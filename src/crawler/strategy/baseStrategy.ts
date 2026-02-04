import { GENRE_ALL } from '../../constants';
import { Genre } from '../../objects/genre';
import { Site } from '../../objects/Site';
import { CrawlerStrategy } from './crawlerStrategy';

export interface CrawlerStrategyConfig {
  top100Path: string;
  genreLinkSelector: string;
  globalTop100Path: string;
}

export abstract class BaseStrategy implements CrawlerStrategy {
  constructor(
    protected readonly site: Site,
    protected readonly config: CrawlerStrategyConfig
  ) {}

  execute(document: Document): void {
    const globalTop100 = new Genre(
      GENRE_ALL,
      `${this.site.getUrl()}${this.config.globalTop100Path}`
    );
    const top100GenreUrls: Genre[] = [globalTop100];

    document.querySelectorAll(this.config.genreLinkSelector).forEach((el) => {
      const link = el.getAttribute('href');
      const text = el.textContent?.trim();
      if (text && link) {
        const top100Link = `${this.site.getUrl()}${link}${this.config.top100Path}`;
        top100GenreUrls.push(new Genre(text, top100Link));
      }
    });

    this.site.setTopLinks(top100GenreUrls);
  }
}
