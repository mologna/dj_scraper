import { BEATPORT_ELEMENT_LIST_SELECTOR } from '../constants';
import { Song } from '../../objects/song';
import { ScraperStrategy } from './scraperStrategy';

export const BeatportStrategy: ScraperStrategy = (document: Document) => {
  return Array.from(document.querySelectorAll(BEATPORT_ELEMENT_LIST_SELECTOR))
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
