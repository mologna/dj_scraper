import { keyInSelect } from 'readline-sync';
import { ERROR_EXIT_AT_USER_REQUEST } from '../constants';

export const keyInSelectWithExitOnEmpty = (
  options: string[],
  text: string,
  defaultValue?: number
) => {
  const sourceKeyIn: number = keyInSelect(options, text, {
    defaultInput: defaultValue ? defaultValue.toString() : undefined
  });
  if (sourceKeyIn === -1) {
    console.log(ERROR_EXIT_AT_USER_REQUEST);
    process.exit(1);
  }
  return sourceKeyIn;
};
