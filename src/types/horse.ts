export interface Pedigree {
  sireOfSire: string;
  damOfSire: string;
  sireOfDam: string;
  damOfDam: string;
}

export interface BaseHorse {
  id: string;
  name: string;
  sire: string;
  dam: string;
  birthYear: number;
  color: string;
  height: string;
  description: string;
  images: string[];
  pedigree: Pedigree;
}

export interface Foal extends BaseHorse {
  gender: 'Colt' | 'Filly';
  price: string;
  status: 'Available' | 'Reserved' | 'Sold';
}

export interface YoungHorseForSale extends BaseHorse {
  gender: 'Gelding' | 'Mare' | 'Stallion';
  price: string;
  status: 'Available' | 'Reserved' | 'Sold';
  discipline: string;
  level: string;
  videos?: string[];
}

export interface Broodmare extends BaseHorse {
  offspring: string[];
  achievements: string[];
}

export interface Stallion extends BaseHorse {
  studFee: string;
  achievements: string[];
  offspring: string[];
}

export interface YoungHorseInTraining extends BaseHorse {
  gender: 'Gelding' | 'Mare' | 'Stallion';
  discipline: string;
  currentLevel: string;
  trainer: string;
  forSale: boolean;
}

export interface PerformanceHorse extends BaseHorse {
  gender: 'Gelding' | 'Mare' | 'Stallion';
  discipline: string;
  currentLevel: string;
  rider: string;
  achievements: string[];
  forSale: boolean;
}

export interface HorseData {
  foals: Foal[];
  youngHorsesForSale: YoungHorseForSale[];
  broodmares: Broodmare[];
  stallions: Stallion[];
  youngHorsesInTraining: YoungHorseInTraining[];
  performanceTeam: PerformanceHorse[];
}
