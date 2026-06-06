export interface Word {
  id: number;
  character: string;
  pinyin: string;
  meaning: string;
  example?: string;
  examplePinyin?: string;
  exampleMeaning?: string;
}

export interface GrammarPoint {
  id: number;
  title: string;
  explanation: string;
  examples: {
    chinese: string;
    pinyin: string;
    english: string;
  }[];
}
