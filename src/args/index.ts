import * as fs from 'fs';
import { ArgumentParser } from 'argparse';
import { NewArgs, OutputType } from './args';
import { InputError } from '../errors/inputError';
import { Source } from '../types/source';

const parser = new ArgumentParser({
  description: 'Scraper',
  add_help: true
});

parser.add_argument('-s', '--source', {
  help: 'The data source to crawl for genre lists (case-insensitive)',
  choices: ['beatport', 'traxsource'],
  default: 'beatport'
});

parser.add_argument('-o', '--output', {
  help: 'Where to output the data, either "console" or a file (case-insensitive)',
  choices: ['console', 'file'],
  default: 'file'
});

parser.add_argument('-d', '--directory', {
  help: '(If file output specified) The directory output should be written to.',
  default: './output'
});

export const getArgs: () => NewArgs = () => {
  try {
    const args = parser.parse_args();
    return validateAndFormatArgs(args);
  } catch (f: any) {
    throw new InputError(f.message, {
      cause: f.cause
    });
  }
};

const validateOutputPath = (path: string) => {
  if (!fs.existsSync(path)) {
    throw new InputError('Provided output directory does not exist.');
  }

  if (!fs.lstatSync(path).isDirectory()) {
    throw new InputError(
      `Provided output directory (${path})is not a directory.`
    );
  }

  try {
    fs.accessSync(path, fs.constants.W_OK);
  } catch (e: any) {
    throw new InputError(
      `User does not have write permission to the provided output directory (${path}).`
    );
  }
};

const validateAndFormatArgs: (args: any) => NewArgs = (args: any) => {
  const source: Source = args.source as Source;
  const outputType: OutputType = args.output as OutputType;
  const directory: string = args.directory;
  if (outputType === 'file') {
    validateOutputPath(directory);
  }
  return {
    source,
    outputType,
    directory
  };
};
