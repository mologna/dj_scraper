import { keyInSelect } from 'readline-sync';

export const keyInSelectWithExitOnEmpty = (
  options: string[],
  text: string,
  defaultValue?: number
) => {
  const sourceKeyIn: number = keyInSelect(options, text, {
    defaultInput: defaultValue ? defaultValue.toString() : undefined
  });
  if (sourceKeyIn === -1) {
    process.exit('Exiting script at user request.');
  }
  return sourceKeyIn;
};
