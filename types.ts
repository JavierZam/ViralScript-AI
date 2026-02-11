export interface ScriptSection {
  time: string;
  visual: string;
  overlay: string;
  sfx: string;
  vo: string;
}

export interface ScriptResponse {
  title: string;
  estimatedDuration: string;
  sections: ScriptSection[];
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  THINKING = 'THINKING',
  GENERATING = 'GENERATING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}