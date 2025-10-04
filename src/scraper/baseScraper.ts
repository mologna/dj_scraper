import { Song } from "../song";
import { fetchWebpage } from "../utils";
import { JSDOM } from 'jsdom';
import { Scrape } from "./iScrape";

export abstract class BaseScraper implements Scrape {
    protected async getDocumentFromUrl(url: string): Promise<Document> {
        const pageText = await fetchWebpage(url);
        // console.log(pageText);
        const dom = new JSDOM(pageText);
        return dom.window.document;
    }

    public async scrape(url: string): Promise<Song[]> {
        const document = await this.getDocumentFromUrl(url);
        return this.getSongsFromDocument(document);
    }

    protected abstract getSongsFromDocument(document: Document): Song[];
}