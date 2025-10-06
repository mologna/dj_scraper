import { Source } from '../types/source';

export type OutputType = 'console' | 'file';

export type NewArgs = {
  source: Source;
  directory: string;
  outputType: OutputType;
};
