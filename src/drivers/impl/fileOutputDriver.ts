import {
  DEFAULT_OUTPUT_DIR,
  ERROR_INVALID_INPUT,
  ERROR_USER_MUST_SELECT_GENRE,
  ERROR_VALUE_DOES_NOT_EXIST,
  PROMPT_GENRE_NUMBERS
} from '../../constants';
import { Genre } from '../../objects/genre';
import { question } from 'readline-sync';
import * as fs from 'fs';
import { InputError } from '../../errors/inputError';
import { BaseOutputDriver } from './baseOutputDriver';
import { Driver } from '../driver';
import { createDirectoryIfNotExist, validateDirectoryPath } from '../../utils';

export class FileOutputDriver extends BaseOutputDriver implements Driver {
  private outputDirectory: string = DEFAULT_OUTPUT_DIR;

  public setOutputDirectory(outputDirectory: string) {
    validateDirectoryPath(outputDirectory);
    createDirectoryIfNotExist(outputDirectory);
    this.outputDirectory = outputDirectory;
  }

  protected output(genre: Genre): void {
    const output = genre.getSongOutput(this.site.getName());
    const filepath = `${this.outputDirectory}/${genre.getFileFriendlyGenre()}.txt`;
    fs.writeFileSync(filepath, output);
  }

  protected getUserDownloadOptions(): Genre[] {
    while (true) {
      const userInput: string = this.questionUserForGenresToScrape();
      if (userInput.length === 0) {
        return this.site.getTopLinks();
      }

      try {
        const userGenreChoices: number[] =
          this.convertCommaDelimitedNumbers(userInput);
        return userGenreChoices
          .sort()
          .map((val) => this.site.getTopLinks()[val]);
      } catch (e: any) {
        console.log(e.message);
      }
    }
  }

  private questionUserForGenresToScrape(): string {
    return question(PROMPT_GENRE_NUMBERS, { defaultInput: '' });
  }

  protected validateUserDownloadOptions(genres: Genre[]): void {
    if (genres.length === 0) {
      throw new InputError(ERROR_USER_MUST_SELECT_GENRE);
    }
  }

  private convertCommaDelimitedNumbers(userInput: string): number[] {
    return userInput.split(',').map((item: string) => {
      let element: number;
      try {
        element = parseInt(item.trim()) - 1;
      } catch (e: any) {
        throw new InputError(ERROR_INVALID_INPUT + item);
      }

      if (element < 0 || element >= this.site.getTopLinks().length) {
        throw new InputError(ERROR_VALUE_DOES_NOT_EXIST + item);
      }

      return element;
    });
  }
}
