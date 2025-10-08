export class StringUtils {
  public static padCenter(
    input: string,
    totalWidth: number,
    paddingString: string
  ): string {
    if (input.length >= totalWidth - 2) {
      return input;
    }

    const inputWithSpaces = ` ${input} `;
    const halfInputLength = inputWithSpaces.length / 2 + totalWidth / 2;
    return inputWithSpaces
      .padStart(halfInputLength, paddingString)
      .padEnd(totalWidth, paddingString);
  }

  public static bannerWrap(content: string, width: number): string {
    const asteriskString = '*'.padEnd(width, '*');
    const bannerTitle = this.padCenter(` ${content} `, width, '-');
    return `${asteriskString}\r\n${bannerTitle}\r\n${asteriskString}`;
  }

  public static uppercaseFirst(item: string): string {
    return item.at(0)?.toLocaleUpperCase() + item.substring(1);
  }
}
