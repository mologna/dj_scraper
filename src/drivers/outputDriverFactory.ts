import { Args } from '../args';
import { OutputType, outputTypes } from '../types/outputType';
import { Source, sources } from '../types/source';
import { uppercaseFirst } from '../utils/uppercaseFirst';
import { Driver } from './driver';
import { ConsoleOutputDriver } from './impl/consoleOutputDriver';
import { FileOutputDriver } from './impl/fileOutputDriver';
import { keyInSelect, questionPath } from 'readline-sync';
import {
  createDirectoryIfNotExist,
  validateDirectoryPath
} from '../utils/file';

export type OutputDriverFactory = (args: Args) => Driver;

export class OutputDriverFactoryNew {
  public static buildOutputDriver(scriptArgs: Args | null): Driver {
    const args: Args = scriptArgs ? scriptArgs : this.queryForOutputDriver();
    return this.getOutputDriverFromArgs(args);
  }

  private static queryForOutputDriver(): Args {
    const source: Source =
      sources[
        this.keyInSelectWithExit(
          sources.map((source) => uppercaseFirst(source)),
          'Select source: '
        )
      ];
    const outputType: OutputType =
      outputTypes[this.keyInSelectWithExit(outputTypes, 'Select output: ')];
    let directory = outputType === 'file' ? this.getDirectory() : '';
    return {
      source,
      outputType,
      directory
    };
  }

  private static getDirectory(): string {
    while (true) {
      try {
        const directory = questionPath(
          'Enter the output directory (relative): '
        );
        validateDirectoryPath(directory);
        createDirectoryIfNotExist(directory);
        return directory;
      } catch (e: any) {
        console.log('Input not valid - ', e.message);
      }
    }
  }

  private static keyInSelectWithExit(options: string[], text: string): number {
    const sourceKeyIn: number = keyInSelect(options, text);
    if (sourceKeyIn === -1) {
      process.exit('Exiting script at user request.');
    }
    return sourceKeyIn;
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
