export interface Movie {
  id: string;
  title: string;
  year: string;
  rating: number;
  duration: string;
  genre: string;
  synopsis: string;
  poster: string;
  backdrop: string;
  imagePrompt?: string;
  isNew?: boolean;
}

export type Genre = string;
