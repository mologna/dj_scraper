import { Args } from '../args';
import {
  MESSAGE_INPUT_NOT_VALID,
  OUTPUT_TYPE_FILE,
  PROMPT_DEFAULT_DIRECTORY,
  PROMPT_OUTPUT_DIRECTORY,
  PROMPT_SELECT_OUTPUT,
  PROMPT_SELECT_SOURCE
} from '../constants';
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
          sources.map((s) => StringUtils.uppercaseFirst(s)),
          PROMPT_SELECT_SOURCE,
          1
        )
      ];
    const outputType: OutputType =
      outputTypes[keyInSelectWithExitOnEmpty(outputTypes, PROMPT_SELECT_OUTPUT, 1)];
    let directory = outputType === OUTPUT_TYPE_FILE ? this.getDirectory() : '';
    return {
      source,
      outputType,
      directory
    };
  }

  private static getDirectory(): string {
    while (true) {
      try {
        const directory = questionPath(PROMPT_OUTPUT_DIRECTORY, {
          defaultInput: PROMPT_DEFAULT_DIRECTORY
        });
        validateDirectoryPath(directory);
        createDirectoryIfNotExist(directory);
        return directory;
      } catch (e: any) {
        console.log(MESSAGE_INPUT_NOT_VALID, e.message);
      }
    }
  }

  private static getOutputDriverFromArgs(args: Args): Driver {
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
