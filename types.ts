
export enum LifeStage {
  EGG = '卵期',
  LARVA = '幼虫期',
  PUPA = '蛹期',
  ADULT = '成虫期'
}

export interface EnvironmentalParams {
  temperature: string;
  humidity: string;
  photoperiod: string;
  duration: string;
}

export interface RearingGuide {
  stage: LifeStage;
  icon: string;
  description: string;
  params: EnvironmentalParams;
  keyPoints: string[];
  feeding: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
