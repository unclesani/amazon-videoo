
export enum AppView {
  SCRIPTING = 'SCRIPTING',
  REFERENCE = 'REFERENCE',
  STORYBOARD = 'STORYBOARD',
  STYLE_LOCKER = 'STYLE_LOCKER',
  CONSISTENCY = 'CONSISTENCY',
  BATCH_GEN = 'BATCH_GEN',
  PREVIEW = 'PREVIEW',
  EXPORT = 'EXPORT'
}

export interface Character {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  features: string[];
}

export interface Shot {
  id: number;
  description: string;
  shotType: string;
  movement: string;
  angle: string;
  duration: number;
  imageUrl?: string;
  referenceImage?: string;
}

export interface ScriptAnalysis {
  logicCheck: string;
  consistencyCheck: string;
  optimization: string;
  tensionData: { time: string; value: number }[];
}

export interface VisualStyle {
  mode: 'realistic' | 'animation' | 'illustration';
  lighting: string;
  colorScheme: string;
  grainIntensity: number;
}
