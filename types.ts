
export enum GameState {
  SETUP = 'SETUP',
  TRANSITION = 'TRANSITION',
  PLAYING = 'PLAYING',
  RESULT = 'RESULT'
}

export interface Player {
  id: number;
  name: string;
  score: number;
  type: 'FOX' | 'BUNNY';
}

// Fix: Included '未知' to accommodate custom words added by players
export interface ForbiddenWord {
  char: string;
  frequency: string;
  difficulty: '简单' | '中等' | '极难' | '未知';
  description: string;
}

export interface Punishment {
  id: number;
  type: 'TRUTH' | 'DARE';
  content: string;
}
