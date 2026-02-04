import {
  CRAWLING_GENRES_TEMPLATE,
  MESSAGE_INVALID_INPUT,
  PROMPT_DEFAULT_GENRE,
  PROMPT_GENRE_NUMBER
} from '../../constants';
import { BaseOutputDriver } from './baseOutputDriver';
import { questionInt } from 'readline-sync';
import { Genre } from '../../objects/genre';
import { Driver } from '../driver';

export class ConsoleOutputDriver extends BaseOutputDriver implements Driver {
  protected getUserDownloadOptions(): Genre[] {
    const genres: Genre[] = this.site.getTopLinks();
    while (true) {
      const genreNumber: number =
        questionInt(PROMPT_GENRE_NUMBER, {
          defaultInput: PROMPT_DEFAULT_GENRE
        }) - 1;
      if (genreNumber >= 0 && genreNumber < genres.length) {
        console.log(
          CRAWLING_GENRES_TEMPLATE.replace('{site}', this.site.getName())
        );
        return [genres[genreNumber]];
      }

      console.log(MESSAGE_INVALID_INPUT, genreNumber + 1);
    }
  }

  protected validateUserDownloadOptions(genres: Genre[]): void {}

  protected output(genre: Genre): void {
    const output = genre.getSongOutput(this.site.getName(), false);
    console.log(output);
  }
}
