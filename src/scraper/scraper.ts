import { Song } from "../objects/song";
import { fetchWebpage } from "../utils/fetchWebpage";
import { JSDOM } from 'jsdom';
import { Source } from "../types/source";
import { ScraperStrategy } from "./strategy/scraperStrategy";
import { StrategyFactory } from "./strategy/strategyFactory";

export class Scraper {
    private readonly strategy: ScraperStrategy;
    constructor(source: Source) {
        this.strategy = StrategyFactory(source);
    }

    private async getDocumentFromUrl(url: string): Promise<Document> {
        const pageText = await fetchWebpage(url);
        const dom = new JSDOM(pageText);
        return dom.window.document;
    }

    public async scrape(url: string): Promise<Song[]> {
        const document = await this.getDocumentFromUrl(url);
        return this.strategy(document);
    }
}