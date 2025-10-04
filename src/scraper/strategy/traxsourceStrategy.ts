import { Song } from "../../types/song";
import { ScraperStrategy } from "./scraperStrategy";

const ARTIST_LIST_SELECTOR = 'div.trk-cell.artists';
const TITLE_LIST_SELECTOR = 'div.trk-cell.title';

const getContent = (document: Document, selector: string): string[] => {
    const divs = Array.from(document.querySelectorAll(selector));
    divs.shift();
    return divs.map((e) => e.textContent?.trim()).filter(value => value !== undefined);
}

export const TraxsourceStrategy: ScraperStrategy = (document: Document) => {
    const artists = getContent(document, ARTIST_LIST_SELECTOR);
    const titles = getContent(document, TITLE_LIST_SELECTOR);
    console.log(artists.length);
    console.log(titles.length);
    return artists.map((artist, index: number) => new Song(titles[index], artist))
}