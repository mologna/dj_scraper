import { Args } from '../args';
import { OutputType, outputTypes } from '../types/outputType';
import { Source, sources } from '../types/source';
import { Driver } from './driver';
import { ConsoleOutputDriver } from './impl/consoleOutputDriver';
import { FileOutputDriver } from './impl/fileOutputDriver';
import { questionPath } from 'readline-sync';
import {
  createDirectoryIfNotExist,
  validateDirectoryPath,
  StringUtils,
  keyInSelectWithExitOnEmpty
} from '../utils';

export type OutputDriverFactory = (args: Args) => Driver;

export class OutputDriverFactoryNew {
  public static buildOutputDriver(scriptArgs: Args | null): Driver {
    const args: Args = scriptArgs ? scriptArgs : this.queryForOutputDriver();
    return this.getOutputDriverFromArgs(args);
  }

  private static queryForOutputDriver(): Args {
    const source: Source =
      sources[
        keyInSelectWithExitOnEmpty(
          sources.map((source) => StringUtils.uppercaseFirst(source)),
          'Select source: ',
          1
        )
      ];
    const outputType: OutputType =
      outputTypes[
        keyInSelectWithExitOnEmpty(outputTypes, 'Select output: ', 1)
      ];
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
          'Enter the output directory (relative, default ./output): ',
          {
            defaultInput: './output'
          }
        );
        validateDirectoryPath(directory);
        createDirectoryIfNotExist(directory);
        return directory;
      } catch (e: any) {
        console.log('Input not valid - ', e.message);
      }
    }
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
