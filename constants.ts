
import { City, Category, Job } from './types';

export const CITIES: City[] = ['સુરત', 'અમદાવાદ', 'વડોદરા', 'રાજકોટ'];

export const CATEGORIES: Category[] = [
  { id: 'factory', name: 'ફેક્ટરી કામ', icon: '🏭' },
  { id: 'helper', name: 'હેલ્પર', icon: '👷' },
  { id: 'driver', name: 'ડ્રાઇવર', icon: '🚚' },
  { id: 'welder', name: 'વેલ્ડર / ફિટર', icon: '👨‍🏭' },
  { id: 'operator', name: 'મશીન ઓપરેટર', icon: '⚙️' },
  { id: 'electrician', name: 'ઇલેક્ટ્રીશિયન', icon: '⚡' },
  { id: 'packing', name: 'પેકિંગ / લોડિંગ', icon: '📦' },
];

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'વેલ્ડર જોઈએ છે',
    location: 'કતારગામ',
    city: 'સુરત',
    salary: '₹18,000 – ₹22,000',
    experience: '2 વર્ષ',
    timing: 'સવાર 9 થી સાંજ 6',
    category: 'વેલ્ડર / ફિટર',
    description: 'અમારે તાત્કાલિક અનુભવી વેલ્ડરની જરૂર છે. સવારના નાસ્તો અને બપોરનું જમવાનું મળશે.',
    phone: '9876543210',
    isUrgent: true,
    postedAt: '2 કલાક પહેલા'
  },
  {
    id: '2',
    title: 'ડ્રાઇવર જોઈએ છે',
    location: 'નરોડા',
    city: 'અમદાવાદ',
    salary: '₹15,000 – ₹18,000',
    experience: '3 વર્ષ',
    timing: 'સવાર 8 થી રાત 8',
    category: 'ડ્રાઇવર',
    description: 'ભારે વાહન ચલાવવા માટે ડ્રાઈવર જોઈએ છે. લાયસન્સ ફરજીયાત છે.',
    phone: '9988776655',
    isUrgent: false,
    postedAt: '5 કલાક પહેલા'
  },
  {
    id: '3',
    title: 'મશીન ઓપરેટર - તાત્કાલિક જોઈએ છે',
    location: 'જી.આઈ.ડી.સી. મકરપુરા',
    city: 'વડોદરા',
    salary: '₹20,000 – ₹25,000',
    experience: 'અનુભવ વગર પણ ચાલશે',
    timing: 'ડે-નાઈટ શિફ્ટ',
    category: 'મશીન ઓપરેટર',
    description: 'નવા મશીન ઓપરેટર માટે ટ્રેનિંગ આપવામાં આવશે. રહેવાની સગવડ કંપની તરફથી.',
    phone: '9000011111',
    isUrgent: true,
    postedAt: '1 દિવસ પહેલા'
  },
  {
    id: '4',
    title: 'પેકિંગ માટે હેલ્પર જોઈએ છે',
    location: 'શાપર',
    city: 'રાજકોટ',
    salary: '₹12,000 – ₹14,000',
    experience: 'ફ્રેશર',
    timing: 'સવાર 10 થી સાંજ 7',
    category: 'પેકિંગ / લોડિંગ',
    description: 'હાર્ડવેર ફેક્ટરીમાં પેકિંગ અને લોડિંગ માટે માણસો જોઈએ છે.',
    phone: '8888877777',
    isUrgent: false,
    postedAt: '3 કલાક પહેલા'
  }
];
