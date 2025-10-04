import { Song } from "../song";
import { Scrape } from "./iScrape";
import { BaseScraper } from "./baseScraper";

export class TraxsourceScrape extends BaseScraper implements Scrape {
    private static readonly ARTIST_LIST_SELECTOR = 'div.trk-cell.artists';
    protected getSongsFromDocument(document: Document): Song[] {
        const artistDivs = Array.from(document.querySelectorAll(TraxsourceScrape.ARTIST_LIST_SELECTOR));
        artistDivs.shift();
        const artists = artistDivs.map((e) => e.textContent?.trim());
        console.log(artists.length);

        return []
    }
}