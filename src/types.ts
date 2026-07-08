export interface Milestone {
  id: string;
  title: string;
  date: string;
  description: string;
  details?: string;
  image?: string;
}

export interface Note {
  id: string;
  content: string;
  author: 'S' | 'P';
  date?: string;
  rotation?: number;
}

export interface ChatMemory {
  id: string;
  title: string;
  category: 'cute' | 'funny' | 'emotional' | 'latenight' | 'random';
  image: string;
  subtitle: string;
}

export interface GalleryImage {
  id: string;
  image: string;
  description: string;
  aspect: 'square' | 'portrait' | 'landscape' | 'span-2';
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
}
