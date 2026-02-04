import { keyInSelect } from 'readline-sync';
import { ERROR_EXIT_AT_USER_REQUEST } from '../constants';

export const keyInSelectWithExitOnEmpty = (
  options: string[],
  prompt: string,
  defaultIndex?: number
): number => {
  const result = keyInSelect(options, prompt, {
    defaultInput: defaultIndex?.toString()
  });
  if (result === -1) {
    console.log(ERROR_EXIT_AT_USER_REQUEST);
    process.exit(1);
  }
  return result;
};
