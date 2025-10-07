export const padCenter = (input: string, totalWidth: number, paddingString: string) => {
    if (input.length >= totalWidth - 2) {
        return input;
    }

    const paddingLength = (input.length / 2) - 1;
    const inputWithSpaces = ` ${input} `;
    return inputWithSpaces.padStart(paddingLength, paddingString).padEnd(paddingLength, paddingString);
}