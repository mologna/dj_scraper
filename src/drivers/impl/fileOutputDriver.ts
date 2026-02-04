import {
  DEFAULT_OUTPUT_DIR,
  ERROR_INVALID_INPUT,
  ERROR_USER_MUST_SELECT_GENRE,
  ERROR_VALUE_DOES_NOT_EXIST,
  PROMPT_GENRE_NUMBERS
} from '../../constants';
import { Genre } from '../../objects/genre';
import { Source } from '../../types/source';
import { InputError } from '../../errors/inputError';
import { ensureDirectory } from '../../utils';
import { BaseOutputDriver } from './baseOutputDriver';
import { Site } from '../../objects/Site';
import { Song } from '../../objects/song';
import { FileWriter } from '../fileWriter';
import { UserInputProvider } from '../userInputProvider';
import { FsFileWriter } from './fsFileWriter';
import { ReadlineSyncUserInputProvider } from './readlineSyncUserInputProvider';

export type DirectoryEnsurer = (dir: string) => void;

export class FileOutputDriver extends BaseOutputDriver {
  private outputDirectory: string = DEFAULT_OUTPUT_DIR;
  private readonly fileWriter: FileWriter;
  private readonly directoryEnsurer: DirectoryEnsurer;
  private readonly userInputProvider: UserInputProvider;

  constructor(
    source: Source,
    crawler?: { crawl(site: Site): Promise<void> },
    scraper?: { scrape(url: string): Promise<Song[]> },
    fileWriter?: FileWriter,
    directoryEnsurer?: DirectoryEnsurer,
    userInputProvider?: UserInputProvider
  ) {
    super(source, crawler, scraper);
    this.fileWriter = fileWriter ?? new FsFileWriter();
    this.directoryEnsurer = directoryEnsurer ?? ensureDirectory;
    this.userInputProvider =
      userInputProvider ?? new ReadlineSyncUserInputProvider();
  }

  public setOutputDirectory(outputDirectory: string): void {
    this.directoryEnsurer(outputDirectory);
    this.outputDirectory = outputDirectory;
  }

  protected output(genre: Genre): void {
    const output = genre.getSongOutput(this.site.getName());
    const filepath = `${this.outputDirectory}/${genre.getFileFriendlyGenre()}.txt`;
    this.fileWriter.writeFile(filepath, output);
  }

  protected getUserDownloadOptions(): Genre[] {
    while (true) {
      const userInput: string = this.userInputProvider.question(
        PROMPT_GENRE_NUMBERS,
        { defaultInput: '' }
      );
      if (userInput.length === 0) {
        return this.site.getTopLinks();
      }

      try {
        const userGenreChoices: number[] =
          this.convertCommaDelimitedNumbers(userInput);
        return userGenreChoices
          .sort((a, b) => a - b)
          .map((val) => this.site.getTopLinks()[val]);
      } catch (e: unknown) {
        console.log((e as Error).message);
      }
    }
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
        element = parseInt(item.trim(), 10) - 1;
      } catch {
        throw new InputError(ERROR_INVALID_INPUT + item);
      }

      if (element < 0 || element >= this.site.getTopLinks().length) {
        throw new InputError(ERROR_VALUE_DOES_NOT_EXIST + item);
      }

      return element;
    });
  }
}
