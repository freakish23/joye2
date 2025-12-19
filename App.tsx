
import React, { useState } from 'react';
import { Screen, City, Category, Job } from './types';
import { CITIES, CATEGORIES, MOCK_JOBS } from './constants';
import { optimizeJobDescription } from './services/geminiService';

// --- Icons Mapping ---

const CityIcons: Record<string, React.ReactNode> = {
  'સુરત': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
      <path d="M6 3h12l4 8-10 10L2 11l4-8z" />
      <path d="M2 11h20" />
    </svg>
  ),
  'અમદાવાદ': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
      <path d="M3 21h18M5 21V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10" />
    </svg>
  ),
  'વડોદરા': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
      <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  'રાજકોટ': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
};

// --- Mobile Components ---

const MobileHeader: React.FC<{ 
  title: string; 
  onBack?: () => void;
  subtitle?: string;
}> = ({ title, onBack, subtitle }) => (
  <header className="px-5 pt-12 pb-4 bg-white border-b border-gray-50 shrink-0">
    <div className="flex items-center gap-4">
      {onBack && (
        <button onClick={onBack} className="w-10 h-10 -ml-2 flex items-center justify-center text-indigo-600 active:bg-indigo-50 rounded-full transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        </button>
      )}
      <div>
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-xs text-indigo-600 font-medium">{subtitle}</p>}
      </div>
    </div>
  </header>
);

const MobileNavBar: React.FC<{ 
  activeScreen: Screen; 
  onNavigate: (s: Screen) => void 
}> = ({ activeScreen, onNavigate }) => (
  <nav className="bottom-nav grid grid-cols-2 h-20 shrink-0">
    <button 
      onClick={() => onNavigate('LISTING')}
      className={`nav-item ${activeScreen === 'LISTING' ? 'active' : ''}`}
    >
      <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      <span>નોકરી શોધો</span>
    </button>
    <button 
      onClick={() => onNavigate('POST_JOB')}
      className={`nav-item ${activeScreen === 'POST_JOB' ? 'active' : ''}`}
    >
      <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
      <span>નોકરી મૂકો</span>
    </button>
  </nav>
);

const JobListItem: React.FC<{ job: Job; onClick: (job: Job) => void }> = ({ job, onClick }) => (
  <div 
    onClick={() => onClick(job)}
    className="bg-white p-5 mb-3 rounded-2xl border border-gray-100 active:bg-gray-50 transition-colors"
  >
    <div className="flex justify-between items-start mb-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded">
        {job.category}
      </span>
      {job.isUrgent && (
        <span className="text-[10px] font-bold text-amber-600 flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
          તાત્કાલિક
        </span>
      )}
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-3">{job.title}</h3>
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mb-4">
      <span className="flex items-center gap-1">📍 {job.location}</span>
      <span className="flex items-center gap-1 font-bold text-emerald-600">💰 {job.salary}</span>
      <span className="flex items-center gap-1">⏳ {job.experience}</span>
    </div>
    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
      <span className="text-[10px] text-gray-400">{job.postedAt}</span>
      <button className="text-xs font-bold text-indigo-600 flex items-center gap-1">
        સીધો ફોન કરો →
      </button>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('SPLASH');
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [isPosting, setIsPosting] = useState(false);

  const filteredJobs = jobs.filter(j => 
    (!selectedCity || j.city === selectedCity) && 
    (!selectedCategory || j.category === selectedCategory.name)
  );

  const handleJobPost = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPosting(true);
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const desc = formData.get('desc') as string;
    const finalDesc = await optimizeJobDescription(title, desc);

    const newJob: Job = {
      id: Date.now().toString(),
      title: title,
      location: formData.get('location') as string,
      city: formData.get('city') as City,
      salary: `₹${formData.get('salary')}`,
      experience: formData.get('exp') as string,
      timing: formData.get('timing') as string,
      category: formData.get('cat') as string,
      description: finalDesc || desc,
      phone: formData.get('phone') as string,
      isUrgent: true,
      postedAt: 'હમણાં જ'
    };

    setJobs([newJob, ...jobs]);
    setIsPosting(false);
    setScreen('LISTING');
  };

  // --- Screens Logic ---

  if (screen === 'SPLASH') {
    return (
      <div className="h-full flex flex-col items-center justify-between p-10 bg-white">
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-32 h-32 bg-indigo-50 rounded-3xl flex items-center justify-center mb-8 rotate-3 shadow-sm">
            <span className="text-6xl">🔧</span>
          </div>
          <h1 className="text-5xl font-bold mb-3 text-gray-900">જોઈએ છે</h1>
          <p className="text-lg text-gray-400 font-medium">કામ મેળવો, નજીક માં.</p>
        </div>
        <button 
          onClick={() => setScreen('CITY_SELECT')}
          className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-xl font-bold shadow-lg shadow-indigo-100 active:scale-95 transition-transform"
        >
          શરૂ કરો
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      
      {/* Header Area */}
      {screen === 'CITY_SELECT' && <MobileHeader title="તમારું શહેર" />}
      {screen === 'CATEGORY_SELECT' && <MobileHeader title="શું કામ જોઈએ છે?" onBack={() => setScreen('CITY_SELECT')} />}
      {screen === 'LISTING' && (
        <MobileHeader 
          title={selectedCategory?.name || 'બધી નોકરીઓ'} 
          subtitle={selectedCity || 'ગુજરાત'}
          onBack={() => setScreen('CATEGORY_SELECT')} 
        />
      )}
      {screen === 'DETAIL' && <MobileHeader title="નોકરીની વિગત" onBack={() => setScreen('LISTING')} />}
      {screen === 'POST_JOB' && <MobileHeader title="નવી જાહેરાત" />}

      {/* Main Content Scroll Area */}
      <main className="app-content px-5 pt-2">
        
        {screen === 'CITY_SELECT' && (
          <div className="grid grid-cols-2 gap-4 pb-10">
            {CITIES.map(city => (
              <button
                key={city}
                onClick={() => { setSelectedCity(city); setScreen('CATEGORY_SELECT'); }}
                className="city-grid-item"
              >
                <div className="text-indigo-600 mb-2">{CityIcons[city]}</div>
                <span className="text-base font-bold text-gray-700">{city}</span>
              </button>
            ))}
          </div>
        )}

        {screen === 'CATEGORY_SELECT' && (
          <div className="space-y-3 pb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat); setScreen('LISTING'); }}
                className="w-full bg-white p-4 flex items-center gap-4 rounded-2xl border border-gray-100 active:bg-gray-50 transition-colors"
              >
                <span className="text-3xl bg-indigo-50 w-12 h-12 flex items-center justify-center rounded-xl">{cat.icon}</span>
                <span className="text-lg font-bold text-gray-800">{cat.name}</span>
                <span className="ml-auto text-gray-300">→</span>
              </button>
            ))}
            <button
              onClick={() => { setSelectedCategory(null); setScreen('LISTING'); }}
              className="w-full py-4 text-sm font-bold text-gray-400"
            >
              બધી કેટેગરી જુઓ
            </button>
          </div>
        )}

        {screen === 'LISTING' && (
          <div className="pb-10">
            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => (
                <JobListItem key={job.id} job={job} onClick={(j) => { setSelectedJob(j); setScreen('DETAIL'); }} />
              ))
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 font-medium">આ કેટેગરી માં કોઈ નોકરી નથી.</p>
              </div>
            )}
          </div>
        )}

        {screen === 'DETAIL' && selectedJob && (
          <div className="pb-10">
            <div className="bg-white rounded-3xl p-6 border border-gray-100 mb-4">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 leading-snug">{selectedJob.title}</h2>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">પગાર</span>
                  <span className="text-lg font-bold text-emerald-600">{selectedJob.salary}</span>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">અનુભવ</span>
                  <span className="text-lg font-bold">{selectedJob.experience}</span>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">વિસ્તાર</span>
                  <span className="text-lg font-bold">{selectedJob.location}</span>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">સમય</span>
                  <span className="text-lg font-bold">{selectedJob.timing}</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-400 uppercase mb-3">કામની વિગત</h4>
                <p className="text-gray-700 leading-relaxed bg-indigo-50/30 p-4 rounded-xl italic">
                  "{selectedJob.description}"
                </p>
              </div>

              <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <span className="text-xl">🛡️</span>
                <span className="text-xs font-bold text-emerald-800 tracking-tight">આ જાહેરાત ચકાસાયેલ (Verified) છે.</span>
              </div>
            </div>

            <a 
              href={`tel:${selectedJob.phone}`}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
            >
              📞 સીધો ફોન કરો
            </a>
          </div>
        )}

        {screen === 'POST_JOB' && (
          <form onSubmit={handleJobPost} className="space-y-5 pb-10 pt-2">
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-3xl border border-gray-100 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">કામનું નામ</label>
                  <input required name="title" placeholder="દા.ત. ફેક્ટરી હેલ્પર" className="w-full p-4 bg-gray-50 rounded-xl border-none text-base focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">શહેર</label>
                    <select name="city" className="w-full p-4 bg-gray-50 rounded-xl border-none text-base">
                      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">વિસ્તાર</label>
                    <input required name="location" placeholder="વિસ્તાર" className="w-full p-4 bg-gray-50 rounded-xl border-none text-base" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">પગાર (₹)</label>
                  <input required name="salary" type="number" placeholder="પગાર" className="w-full p-4 bg-gray-50 rounded-xl border-none text-base" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">મોબાઈલ નંબર</label>
                  <input required name="phone" type="tel" placeholder="00000 00000" className="w-full p-4 bg-gray-50 rounded-xl border-none text-base" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">કેટેગરી</label>
                  <select name="cat" className="w-full p-4 bg-gray-50 rounded-xl border-none text-base">
                    {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">વધારાની માહિતી</label>
                  <textarea name="desc" rows={3} placeholder="જરૂરી વિગત..." className="w-full p-4 bg-gray-50 rounded-xl border-none text-base"></textarea>
                </div>
              </div>
            </div>
            <button 
              type="submit" 
              disabled={isPosting}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-xl font-bold shadow-lg disabled:opacity-50"
            >
              {isPosting ? 'રાહ જુઓ...' : 'નોકરી ની જાહેરાત મૂકો'}
            </button>
          </form>
        )}
      </main>

      {/* Nav Bar */}
      {(screen === 'LISTING' || screen === 'POST_JOB' || screen === 'DETAIL') && (
        <MobileNavBar 
          activeScreen={screen === 'DETAIL' ? 'LISTING' : screen} 
          onNavigate={(s) => setScreen(s)} 
        />
      )}
    </div>
  );
}
