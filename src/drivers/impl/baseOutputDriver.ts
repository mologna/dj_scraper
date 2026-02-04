import { Crawler } from '../../crawler/crawler';
import { NEWLINE } from '../../constants';
import { Genre } from '../../objects/genre';
import { Site } from '../../objects/Site';
import { Song } from '../../objects/song';
import { Scraper } from '../../scraper/scraper';
import { Source } from '../../types/source';
import { StringUtils } from '../../utils';
import { Driver } from '../driver';

export abstract class BaseOutputDriver implements Driver {
  protected readonly site: Site;
  constructor(source: Source) {
    this.site = new Site(source);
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
    const banner = StringUtils.bannerWrap(
      StringUtils.uppercaseFirst(this.site.getName()),
      100
    );
    console.log(banner);
  }

  protected outputScrapingOptionsForSite(): void {
    this.site.getTopLinks().forEach((genre, i) => {
      console.log(`${i + 1}.\t\t${genre.getGenre()}`);
    });
    console.log(NEWLINE);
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

  private outputGenres(genres: Genre[]): void {
    genres
      .filter((g: Genre) => g.getSongs().length !== 0)
      .forEach((genre: Genre) => {
        this.output(genre);
      });
  }
}
