import { Args } from '../args';
import { OUTPUT_TYPE_CONSOLE, OUTPUT_TYPE_FILE } from '../constants';
import { Driver } from './driver';
import { ConsoleOutputDriver } from './impl/consoleOutputDriver';
import { FileOutputDriver } from './impl/fileOutputDriver';

type OutputDriverBuilder = (args: Args) => Driver;

const OUTPUT_DRIVER_REGISTRY: Record<string, OutputDriverBuilder> = {
  [OUTPUT_TYPE_CONSOLE]: (args) => new ConsoleOutputDriver(args.source),
  [OUTPUT_TYPE_FILE]: (args) => {
    const driver = new FileOutputDriver(args.source);
    driver.setOutputDirectory(args.directory);
    return driver;
  }
};

export const createOutputDriver = (args: Args): Driver => {
  const builder = OUTPUT_DRIVER_REGISTRY[args.outputType];
  if (!builder) {
    throw new Error(`Unknown output type: ${args.outputType}`);
  }
  return builder(args);
};
