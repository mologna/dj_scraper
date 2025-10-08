import { Genre } from '../../objects/genre';
import { question } from 'readline-sync';
import * as fs from 'fs';
import { InputError } from '../../errors/inputError';
import { BaseOutputDriver } from './baseOutputDriver';
import { Driver } from '../driver';

export class FileOutputDriver extends BaseOutputDriver implements Driver {
  private outputDirectory: string = './output';

  public setOutputDirectory(outputDirectory: string) {
    this.outputDirectory = outputDirectory;
    // TODO VALIDATE
  }

  protected output(genre: Genre): void {
    const output = genre.getSongOutput(this.site.getName());
    const filepath = `${this.outputDirectory}/${genre.getFileFriendlyGenre()}.txt`;
    fs.writeFileSync(filepath, output);
  }

  protected getUserDownloadOptions(): Genre[] {
    const userInput: string = this.questionUserForGenresToScrape();
    if (userInput.length === 0) {
      return this.site.getTopLinks();
    }

    const userGenreChoices: number[] =
      this.convertCommaDelimitedNumbers(userInput);
    return userGenreChoices.sort().map((val) => this.site.getTopLinks()[val]);
  }

  private questionUserForGenresToScrape(): string {
    return question(
      'Enter the comma-delimited genre numbers you wish to download, or leave blank for all: ',
      {
        defaultInput: ''
      }
    );
  }

  protected validateUserDownloadOptions(genres: Genre[]): void {
    if (genres.length === 0) {
      throw new InputError('User must select a valid genre.');
    }
  }

  private convertCommaDelimitedNumbers(userInput: string): number[] {
    return userInput.split(',').map((item: string) => {
      let element: number;
      try {
        element = parseInt(item.trim()) - 1;
      } catch (e: any) {
        throw new InputError('Invalid input: ' + item);
      }

      if (element < 0 || element >= this.site.getTopLinks().length) {
        throw new InputError('Provided value does not exist: ' + item);
      }

      return element;
    });
  }
}
