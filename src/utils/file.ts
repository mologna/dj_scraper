import * as fs from 'fs';
import * as path from 'path';
import { InputError } from '../errors/inputError';

export const validateDirectoryPath = (input: string) => {
  // First check if path exists, is a directory, and user can write to it
  if (fs.existsSync(input)) {
    validateExistingPath(input);
  } else {
    validateNewPath(input);
  }
};

export const createDirectoryIfNotExist = (input: string) => {
  try {
    fs.mkdirSync(input, {
      recursive: true
    });
  } catch (e: any) {
    throw new InputError(e.message);
  }
};

const validateExistingPath = (input: string) => {
  const stats = fs.statSync(input);
  if (!stats.isDirectory()) {
    throw new InputError('User provided a file - directory must be provided!');
  }

  try {
    fs.accessSync(input, fs.constants.W_OK);
  } catch (e: any) {
    throw new InputError(
      'User does not have write permissions to the provided directory.'
    );
  }
};

const validateNewPath = (input: string) => {
  let ext = null;
  try {
    ext = path.extname(input);
  } catch (e: any) {
    throw new InputError('Provided path cannot be parsed.');
  }

  if (ext !== null) {
    throw new InputError('Provided path must be a directory.');
  }
};
