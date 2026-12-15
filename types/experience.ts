export interface Responsibility {
  category: string;
  items: string[];
}

export interface Achievement {
  value: string;
  label: string;
}

export interface Experience {
  id: string;
  company: string;
  team?: string;
  role: string;
  location?: string;

  startDate?: string;
  endDate?: string;
  current: boolean;

  description: string;

  responsibilities?: Responsibility[];
  achievements?: Achievement[];
  technologies?: string[];
}