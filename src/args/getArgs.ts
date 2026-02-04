import { ArgumentParser } from 'argparse';
import { Args } from './args';
import { DEFAULT_OUTPUT_DIR, ERROR_SOURCE_REQUIRED } from '../constants';
import { InputError } from '../errors/inputError';
import { createDirectoryIfNotExist, validateDirectoryPath } from '../utils';
import { outputTypes } from '../types/outputType';
import { sources } from '../types/source';

const parser = new ArgumentParser({
  description: 'Scraper',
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

export const getArgs: () => Args | null = () => {
  const { directory, output, source } = parser.parse_args();
  if (!directory && !output && !source) {
    return null;
  }

  if (!source) {
    throw new InputError(ERROR_SOURCE_REQUIRED);
  }

  const outputDir = directory ? directory : DEFAULT_OUTPUT_DIR;
  if (output === 'file') {
    validateDirectoryPath(outputDir);
    createDirectoryIfNotExist(outputDir);
  }

  return { directory: outputDir, outputType: output, source };
};
