import { ArgumentParser } from 'argparse';
import { Args } from './args';
import { InputError } from '../errors/inputError';
import { createDirectoryIfNotExist, validateDirectoryPath } from '../utils';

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
  help: '(If file output specified) The directory output should be written to.'
});

export const getArgs: () => Args | null = () => {
  const { directory, output, source } = parser.parse_args();
  if (!directory && !output && !source) {
    return null;
  } else if ([directory, output, source].some((val) => val === null)) {
    throw new InputError(
      'If providing command-line args, all args must be provided!'
    );
  } else {
    if (output === 'file') {
      validateDirectoryPath(directory);
      createDirectoryIfNotExist(directory);
    }
    
    return { directory, outputType: output, source };
  }
};
