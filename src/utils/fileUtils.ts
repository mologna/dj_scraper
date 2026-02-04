import * as fs from 'fs';
import * as path from 'path';
import {
  ERROR_NO_WRITE_PERMISSION,
  ERROR_PATH_CANNOT_PARSE,
  ERROR_PATH_MUST_BE_DIRECTORY,
  ERROR_USER_PROVIDED_FILE
} from '../constants';
import { InputError } from '../errors/inputError';

export const validateDirectoryPath = (input: string) => {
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
    throw new InputError(ERROR_USER_PROVIDED_FILE);
  }

  try {
    fs.accessSync(input, fs.constants.W_OK);
  } catch (e: any) {
    throw new InputError(ERROR_NO_WRITE_PERMISSION);
  }
};

const validateNewPath = (input: string) => {
  let ext = null;
  try {
    ext = path.extname(input);
  } catch (e: any) {
    throw new InputError(ERROR_PATH_CANNOT_PARSE);
  }

  if (ext !== null) {
    throw new InputError(ERROR_PATH_MUST_BE_DIRECTORY);
  }
};
