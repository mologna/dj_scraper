import { BaseOutputDriver } from './baseOutputDriver';
import { questionInt } from 'readline-sync';
import { Genre } from '../../objects/genre';
import { Driver } from '../driver';
import { InputError } from '../../errors/inputError';

export class ConsoleOutputDriver extends BaseOutputDriver implements Driver {
  protected getUserDownloadOptions(): Genre[] {
    const genres: Genre[] = this.site.getTopLinks();
    while (true) {
      const genreNumber: number =
        questionInt('Input the genre number to scrape (default 1): ', {
          defaultInput: '1'
        }) - 1;
      if (genreNumber >= 0 && genreNumber < genres.length) {
        console.log(`\r\nCrawling ${this.site.getName()} for genres...\r\n`);
        return [genres[genreNumber]];
      }

      console.log('Invalid input provided: ', genreNumber + 1);
    }
  }

  protected validateUserDownloadOptions(genres: Genre[]): void {}

  protected output(genre: Genre): void {
    const output = genre.getSongOutput(this.site.getName(), false);
    console.log(output);
  }
}
