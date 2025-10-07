import { Crawler } from '../crawler/crawler';
import { Genre } from '../objects/genre';
import { Site } from '../objects/Site';
import { Song } from '../objects/song';
import { Scraper } from '../scraper/scraper';
import { Source } from '../types/source';
import { question } from 'readline-sync';
import * as fs from 'fs';
import { uppercaseFirst } from '../utils/uppercaseFirst';
import { InputError } from '../errors/inputError';
import { bannerWrap } from '../utils/bannerWrap';
import { getFileDateString } from '../utils/time';

export class FileOutputDriver {
  private readonly site: Site;
  constructor(
    source: Source,
    private readonly outputDirectory: string
  ) {
    this.site = new Site(source);
  }
  public async drive() {
    await this.addGenresToSite();
    const genres: Genre[] = this.getUserDownloadOptions();
    await this.addTop100SongsToGenre(genres);
    this.outputAllSiteGenresTop100ToFile(genres);
  }

  private async addGenresToSite(): Promise<void> {
    const crawler = new Crawler();
    await crawler.crawl(this.site);
  }

  private async addTop100SongsToGenre(genres: Genre[]): Promise<void> {
    const scraper: Scraper = new Scraper(this.site.getName());
    const dateScraped: Date = new Date();
    for (const genre of genres) {
      const songs: Song[] = await scraper.scrape(genre.getUrl());
      genre.setSongs(songs, dateScraped);
    }
  }

  private outputAllSiteGenresTop100ToFile(genres: Genre[]) {
    genres
      .filter((g) => g.getSongs().length !== 0)
      .forEach((song) => this.outputGenreTop100ToFile(song));
  }

  private outputGenreTop100ToFile(genreTop100: Genre) {
    const filepath = `${this.outputDirectory}/${genreTop100.getFileFriendlyGenre()}.txt`;
    const title = `${uppercaseFirst(this.site.getName())} ${genreTop100.getGenre()} Top 100`;
    const titleBanner = bannerWrap(title, 100);
    const top100List = genreTop100
      .getSongs()
      .map((val, i) => `${i + 1}.\t\t${val.toString()}`)
      .join('\r\n');
    const footer = `Scraped from ${genreTop100.getUrl()} on ${getFileDateString(genreTop100.getDateScraped()!)}`;
    const content = `${titleBanner}\r\n${top100List}\r\n\r\n${footer}`;
    fs.writeFileSync(filepath, content);
  }

  private getUserDownloadOptions(): Genre[] {
    this.outputScrapingOptionsForSite();
    const userInput: string = this.questionUserForGenresToScrape();
    if (userInput.length === 0) {
      return this.site.getTopLinks();
    }

    const userGenreChoices: number[] =
      this.convertCommaDelimitedNumbers(userInput);
    return userGenreChoices.sort().map((val) => this.site.getTopLinks()[val]);
  }

  private outputScrapingOptionsForSite(): void {
    const banner = bannerWrap(uppercaseFirst(this.site.getName()), 60);
    console.log(banner);
    this.site.getTopLinks().forEach((genre, i) => {
      console.log(`${i + 1}.\t\t${genre.getGenre()}`);
    });
    console.log('\r\n');
  }

  private questionUserForGenresToScrape(): string {
    return question(
      'Enter the comma-delimited genre numbers you wish to download, or leave blank for all: ',
      {
        defaultInput: ''
      }
    );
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
