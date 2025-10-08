import { BaseOutputDriver } from './baseOutputDriver';
import { questionInt } from 'readline-sync';
import { Genre } from '../../objects/genre';
import { Driver } from '../driver';
import { InputError } from '../../errors/inputError';

export class ConsoleOutputDriver extends BaseOutputDriver implements Driver {
  protected getUserDownloadOptions(): Genre[] {
    const genres: Genre[] = this.site.getTopLinks();
    const genreNumber: number =
      questionInt('Input the genre number to scrape: ') - 1;
    if (genreNumber < 0 || genreNumber >= genres.length) {
      throw new InputError('Invalid Genre Number!');
    }

    return [genres[genreNumber]];
  }

  protected validateUserDownloadOptions(genres: Genre[]): void {}

  protected output(genre: Genre): void {
    const output = genre.getSongOutput(this.site.getName(), false);
    console.log(output);
  }
}
