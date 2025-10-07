export const padCenter = (
  input: string,
  totalWidth: number,
  paddingString: string
) => {
  if (input.length >= totalWidth - 2) {
    return input;
  }

  const inputWithSpaces = ` ${input} `;
  const halfInputLength = inputWithSpaces.length / 2 + totalWidth / 2;
  return inputWithSpaces
    .padStart(halfInputLength, paddingString)
    .padEnd(totalWidth, paddingString);
};
