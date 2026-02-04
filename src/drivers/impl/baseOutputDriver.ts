import { Crawler } from '../../crawler';
import { Scraper } from '../../scraper';
import { BANNER_WIDTH, NEWLINE } from '../../constants';
import { Genre } from '../../objects/genre';
import { Site } from '../../objects/Site';
import { Song } from '../../objects/song';
import { Source } from '../../types/source';
import { bannerWrap, uppercaseFirst } from '../../utils';
import { Driver } from '../driver';

export abstract class BaseOutputDriver implements Driver {
  protected readonly site: Site;
  protected readonly crawler: { crawl(site: Site): Promise<void> };
  protected readonly scraper: { scrape(url: string): Promise<Song[]> };

  constructor(
    source: Source,
    crawler: { crawl(site: Site): Promise<void> } = new Crawler(),
    scraper: { scrape(url: string): Promise<Song[]> } = new Scraper(source)
  ) {
    this.site = new Site(source);
    this.crawler = crawler;
    this.scraper = scraper;
  }

  public async drive(): Promise<void> {
    await this.addGenresToSite();
    this.outputBannerForSite();
    this.outputScrapingOptionsForSite();
    const genres: Genre[] = this.getUserDownloadOptions();
    this.validateUserDownloadOptions(genres);
    await this.addTop100SongsToGenre(genres);
    this.outputGenres(genres);
  }

  protected abstract output(genre: Genre): void;

  protected abstract getUserDownloadOptions(): Genre[];

  protected abstract validateUserDownloadOptions(genres: Genre[]): void;

  protected outputBannerForSite(): void {
    console.log(bannerWrap(uppercaseFirst(this.site.getName()), BANNER_WIDTH));
  }

  protected outputScrapingOptionsForSite(): void {
    this.site.getTopLinks().forEach((genre, i) => {
      console.log(`${i + 1}.\t\t${genre.getGenre()}`);
    });
    console.log(NEWLINE);
  }

  private async addGenresToSite(): Promise<void> {
    await this.crawler.crawl(this.site);
  }

  private async addTop100SongsToGenre(genres: Genre[]): Promise<void> {
    const dateScraped: Date = new Date();
    for (const genre of genres) {
      const songs: Song[] = await this.scraper.scrape(genre.getUrl());
      genre.setSongs(songs, dateScraped);
    }
  }

  private outputGenres(genres: Genre[]): void {
    genres
      .filter((g: Genre) => g.getSongs().length !== 0)
      .forEach((genre: Genre) => {
        this.output(genre);
      });
  }
}
