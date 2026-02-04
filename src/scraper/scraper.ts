import { Song } from '../objects/song';
import { Source } from '../types/source';
import { FetchDocumentLoader } from './fetchDocumentLoader';
import { DocumentLoader } from './documentLoader';
import { ScraperStrategy } from './strategy/scraperStrategy';
import { createScraperStrategy } from './strategy/strategyFactory';

export class Scraper {
  constructor(
    private readonly source: Source,
    private readonly documentLoader: DocumentLoader = new FetchDocumentLoader()
  ) {}

  async scrape(url: string): Promise<Song[]> {
    const document = await this.documentLoader.loadDocument(url);
    const strategy: ScraperStrategy = createScraperStrategy(this.source);
    return strategy.execute(document);
  }
}
