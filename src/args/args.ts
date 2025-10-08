import { OutputType } from '../types/outputType';
import { Source } from '../types/source';

export type Args = {
  source: Source;
  directory: string;
  outputType: OutputType;
};
