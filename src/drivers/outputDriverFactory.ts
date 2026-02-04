import { Args } from '../args';
import { OUTPUT_TYPE_FILE } from '../constants';
import { Driver } from './driver';
import { ConsoleOutputDriver } from './impl/consoleOutputDriver';
import { FileOutputDriver } from './impl/fileOutputDriver';

export type OutputDriverFactory = (args: Args) => Driver;

export class OutputDriverFactoryNew {
  public static buildOutputDriver(args: Args): Driver {
    const { outputType, source, directory } = args;
    if (outputType === OUTPUT_TYPE_FILE) {
      const driver = new FileOutputDriver(source);
      driver.setOutputDirectory(directory);
      return driver;
    } else {
      return new ConsoleOutputDriver(source);
    }
  }
}
