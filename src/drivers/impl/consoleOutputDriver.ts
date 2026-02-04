import {
  CRAWLING_GENRES_TEMPLATE,
  MESSAGE_INVALID_INPUT,
  PROMPT_DEFAULT_GENRE,
  PROMPT_GENRE_NUMBER
} from '../../constants';
import { Site } from '../../objects/Site';
import { Song } from '../../objects/song';
import { Genre } from '../../objects/genre';
import { Source } from '../../types/source';
import { BaseOutputDriver } from './baseOutputDriver';
import { ReadlineSyncUserInputProvider } from './readlineSyncUserInputProvider';
import { UserInputProvider } from '../userInputProvider';

export class ConsoleOutputDriver extends BaseOutputDriver {
  private readonly userInputProvider: UserInputProvider;

  constructor(
    source: Source,
    crawler?: { crawl(site: Site): Promise<void> },
    scraper?: { scrape(url: string): Promise<Song[]> },
    userInputProvider?: UserInputProvider
  ) {
    super(source, crawler, scraper);
    this.userInputProvider =
      userInputProvider ?? new ReadlineSyncUserInputProvider();
  }

  protected getUserDownloadOptions(): Genre[] {
    const genres: Genre[] = this.site.getTopLinks();
    while (true) {
      const genreNumber: number =
        this.userInputProvider.questionInt(PROMPT_GENRE_NUMBER, {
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

  protected validateUserDownloadOptions(_genres: Genre[]): void {}

  protected output(genre: Genre): void {
    const output = genre.getSongOutput(this.site.getName(), false);
    console.log(output);
  }
}
