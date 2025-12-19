
export type City = 'સુરત' | 'અમદાવાદ' | 'વડોદરા' | 'રાજકોટ';

export interface Job {
  id: string;
  title: string;
  location: string;
  city: City;
  salary: string;
  experience: string;
  timing: string;
  category: string;
  description: string;
  phone: string;
  isUrgent: boolean;
  postedAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export type Screen = 'SPLASH' | 'CITY_SELECT' | 'CATEGORY_SELECT' | 'LISTING' | 'DETAIL' | 'POST_JOB';
