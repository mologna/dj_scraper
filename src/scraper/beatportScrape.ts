import { Song } from "../song";
import { Scrape } from "./iScrape";
import { BaseScraper } from "./baseScraper";

export class BeatportScrape extends BaseScraper implements Scrape {
    private static readonly ELEMENT_LIST_SELECTOR = 'div.cell.title';
    protected getSongsFromDocument(document: Document): Song[] {
            return Array.from(document.querySelectorAll(BeatportScrape.ELEMENT_LIST_SELECTOR)).map(e => {
            const artist = e?.firstChild?.childNodes[1].textContent;
            const title = e?.firstChild?.childNodes[0].textContent;
            if (!!artist && !!title) {
                return new Song(title, artist);
            }

            return null;
        }).filter(e => e !== null);
    }
}