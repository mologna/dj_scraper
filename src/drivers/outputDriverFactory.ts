import { OutputType } from '../args/args';
import { InputError } from '../errors/inputError';
import { Source } from '../types/source';
import { Driver } from './driver';
import { ConsoleOutputDriver } from './impl/consoleOutputDriver';
import { FileOutputDriver } from './impl/fileOutputDriver';

export type OutputDriverFactory = (
  outputType: OutputType,
  source: Source,
  outputDirectory?: string
) => Driver;

export const getOutputDriver: OutputDriverFactory = (
  outputType: OutputType,
  source: Source,
  outputDirectory?: string
) => {
  if (outputType === 'file') {
    if (!outputDirectory) {
      throw new InputError('Output directory not provided. Exiting.');
    }
    const driver = new FileOutputDriver(source);
    driver.setOutputDirectory(outputDirectory);
    return driver;
  } else {
    return new ConsoleOutputDriver(source);
  }
};
