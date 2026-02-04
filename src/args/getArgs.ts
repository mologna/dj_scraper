import { ArgumentParser } from 'argparse';
import { questionPath } from 'readline-sync';
import {
  DEFAULT_OUTPUT_DIR,
  ERROR_SOURCE_REQUIRED,
  MESSAGE_INPUT_NOT_VALID,
  OUTPUT_TYPE_FILE,
  PROMPT_DEFAULT_DIRECTORY,
  PROMPT_OUTPUT_DIRECTORY,
  PROMPT_SELECT_OUTPUT,
  PROMPT_SELECT_SOURCE
} from '../constants';
import { InputError } from '../errors/inputError';
import { OutputType, outputTypes } from '../types/outputType';
import { Source, sources } from '../types/source';
import { ensureDirectory, keyInSelectWithExitOnEmpty, uppercaseFirst } from '../utils';
import { Args } from './args';

const PARSER_DESCRIPTION = 'Scraper';

const parser = new ArgumentParser({
  description: PARSER_DESCRIPTION,
  add_help: true
});

parser.add_argument('-s', '--source', {
  help: 'The data source to crawl for genre lists (case-insensitive)',
  choices: sources
});

parser.add_argument('-o', '--output', {
  help: 'Where to output the data, either "console" or a file (case-insensitive)',
  choices: outputTypes
});

parser.add_argument('-d', '--directory', {
  help: 'The directory output should be written to. Default ' + DEFAULT_OUTPUT_DIR
});

const queryForOutputDriver = (): Args => {
  const source: Source =
    sources[
      keyInSelectWithExitOnEmpty(
        sources.map(uppercaseFirst),
        PROMPT_SELECT_SOURCE,
        1
      )
    ];
  const outputType: OutputType =
    outputTypes[keyInSelectWithExitOnEmpty(outputTypes, PROMPT_SELECT_OUTPUT, 1)];
  const directory =
    outputType === OUTPUT_TYPE_FILE ? getDirectoryInteractive() : '';

  return { source, outputType, directory };
};

const getDirectoryInteractive = (): string => {
  while (true) {
    try {
      const directory = questionPath(PROMPT_OUTPUT_DIRECTORY, {
        defaultInput: PROMPT_DEFAULT_DIRECTORY
      });
      ensureDirectory(directory);
      return directory;
    } catch (e: unknown) {
      console.log(MESSAGE_INPUT_NOT_VALID, (e as Error).message);
    }
  }
};

export const getArgs = (): Args => {
  const { directory, output, source } = parser.parse_args();

  if (!directory && !output && !source) {
    return queryForOutputDriver();
  }

  if (!source) {
    throw new InputError(ERROR_SOURCE_REQUIRED);
  }

  const outputDir = directory ?? DEFAULT_OUTPUT_DIR;
  const outputType: OutputType = output ?? 'console';
  if (outputType === OUTPUT_TYPE_FILE) ensureDirectory(outputDir);

  return { source, outputType, directory: outputDir };
};
