import { Source } from '../types/source';

export type OutputType = 'console' | 'file';

export type Args = {
  source: Source;
  directory: string;
  outputType: OutputType;
};
