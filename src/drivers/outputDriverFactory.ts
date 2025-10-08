import { Args } from '../args';
import { Driver } from './driver';
import { ConsoleOutputDriver } from './impl/consoleOutputDriver';
import { FileOutputDriver } from './impl/fileOutputDriver';

export type OutputDriverFactory = (args: Args) => Driver;

export class OutputDriverFactoryNew {
  public static buildOutputDriver(scriptArgs: Args): Driver {
    const args: Args = scriptArgs ? scriptArgs : this.queryForOutputDriver();
    return this.getOutputDriverFromArgs(args);
  }

  private static queryForOutputDriver(): Args {
    throw new Error('Not Implemented!');
  }

  private static getOutputDriverFromArgs(args: Args): Driver {
    const { outputType, source, directory } = args;
    if (outputType === 'file') {
      const driver = new FileOutputDriver(source);
      driver.setOutputDirectory(directory);
      return driver;
    } else {
      return new ConsoleOutputDriver(source);
    }
  }
}
