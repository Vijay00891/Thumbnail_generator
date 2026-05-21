
export enum AspectRatio {
  SQUARE = '1:1',
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16'
}

export enum StylePreset {
  YOUTUBE = 'Professional YouTube Cinematic',
  GAMING = 'Hyper-realistic Gaming 3D',
  PODCAST = 'Minimalist Podcast Studio',
  TECH = 'Futuristic Tech Review',
  VLOG = 'Vibrant Lifestyle Vlog',
  CYBERPUNK = 'Neon Cyberpunk Aesthetic',
  ANIME = 'High-fidelity Anime Illustration'
}

export interface GenerationHistory {
  id: string;
  url: string;
  prompt: string;
  style: string;
  aspectRatio: string;
  createdAt: number;
}

export interface AppState {
  prompt: string;
  style: StylePreset;
  aspectRatio: AspectRatio;
  colorMood: string;
  isGenerating: boolean;
  generatedImage: string | null;
  history: GenerationHistory[];
}
