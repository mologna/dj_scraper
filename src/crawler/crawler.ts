import { JSDOM } from 'jsdom';
import { Site } from '../objects/Site';
import { PageLoader } from './pageLoader';
import { PlaywrightWrapper } from './playwrightWrapper';
import { CrawlerStrategy } from './strategy/crawlerStrategy';
import { createCrawlerStrategy } from './strategy/strategyFactory';

const htmlToDocument = (html: string): Document =>
  new JSDOM(html).window.document;

export class Crawler {
  constructor(private readonly pageLoader: PageLoader = new PlaywrightWrapper()) {}

  async crawl(site: Site): Promise<void> {
    try {
      const html = await this.pageLoader.loadPageHtml(site.getUrl());
      const document = htmlToDocument(html);
      const strategy: CrawlerStrategy = createCrawlerStrategy(site);
      strategy.execute(document);
    } finally {
      await this.pageLoader.close();
    }
  }
}
