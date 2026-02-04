import {
  TRAXSOURCE_ARTIST_SELECTOR,
  TRAXSOURCE_TITLE_SELECTOR
} from '../constants';
import { Song } from '../../objects/song';
import { ScraperStrategy } from './scraperStrategy';

const getContent = (document: Document, selector: string): string[] => {
  const divs = Array.from(document.querySelectorAll(selector));
  divs.shift();
  return divs
    .map((e) => e.textContent?.trim())
    .filter((value): value is string => value !== undefined);
};

export class TraxsourceStrategy implements ScraperStrategy {
  execute(document: Document): Song[] {
    const artists = getContent(document, TRAXSOURCE_ARTIST_SELECTOR);
    const titles = getContent(document, TRAXSOURCE_TITLE_SELECTOR);
    return artists.map(
      (artist, index: number) => new Song(titles[index], artist)
    );
  }
}
