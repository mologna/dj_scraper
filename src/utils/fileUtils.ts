import * as fs from 'fs';
import * as path from 'path';
import {
  ERROR_NO_WRITE_PERMISSION,
  ERROR_PATH_CANNOT_PARSE,
  ERROR_PATH_MUST_BE_DIRECTORY,
  ERROR_USER_PROVIDED_FILE
} from '../constants';
import { InputError } from '../errors/inputError';

/** Validates path is a writable directory and creates it if it doesn't exist. */
export const ensureDirectory = (dir: string): void => {
  if (fs.existsSync(dir)) {
    const stats = fs.statSync(dir);
    if (!stats.isDirectory()) throw new InputError(ERROR_USER_PROVIDED_FILE);
    try {
      fs.accessSync(dir, fs.constants.W_OK);
    } catch {
      throw new InputError(ERROR_NO_WRITE_PERMISSION);
    }
  } else {
    try {
      if (path.extname(dir)) throw new InputError(ERROR_PATH_MUST_BE_DIRECTORY);
    } catch (e: unknown) {
      if (e instanceof InputError) throw e;
      throw new InputError(ERROR_PATH_CANNOT_PARSE);
    }
    fs.mkdirSync(dir, { recursive: true });
  }
};
