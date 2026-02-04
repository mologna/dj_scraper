import { ArgumentParser } from 'argparse';
import { Args } from './args';
import { InputError } from '../errors/inputError';
import { createDirectoryIfNotExist, validateDirectoryPath } from '../utils';
import { DEFAULT_OUTPUT_DIR } from '../constants';

const parser = new ArgumentParser({
  description: 'Scraper',
  add_help: true
});

parser.add_argument('-s', '--source', {
  help: 'The data source to crawl for genre lists (case-insensitive)',
  choices: ['beatport', 'traxsource']
});

parser.add_argument('-o', '--output', {
  help: 'Where to output the data, either "console" or a file (case-insensitive)',
  choices: ['console', 'file']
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
    throw new InputError(
      'Source must be provided when command-line arguments utilized.'
    );
  }

  const outputDir = directory ? directory : DEFAULT_OUTPUT_DIR;
  if (output === 'file') {
    validateDirectoryPath(outputDir);
    createDirectoryIfNotExist(outputDir);
  }

  return { directory: outputDir, outputType: output, source };
};
