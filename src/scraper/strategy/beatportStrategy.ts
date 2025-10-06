import { Song } from '../../objects/song';
import { ScraperStrategy } from './scraperStrategy';
const ELEMENT_LIST_SELECTOR = 'div.cell.title';

export const BeatportStrategy: ScraperStrategy = (document: Document) => {
  return Array.from(document.querySelectorAll(ELEMENT_LIST_SELECTOR))
    .map((e) => {
      const artist = e?.firstChild?.childNodes[1].textContent;
      const title = e?.firstChild?.childNodes[0].textContent;
      if (!!artist && !!title) {
        return new Song(title, artist);
      }

      return null;
    })
    .filter((e) => e !== null);
};
