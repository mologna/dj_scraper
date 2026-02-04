import { BEATPORT_ELEMENT_LIST_SELECTOR } from '../constants';
import { Song } from '../../objects/song';
import { ScraperStrategy } from './scraperStrategy';

export class BeatportStrategy implements ScraperStrategy {
  execute(document: Document): Song[] {
    return Array.from(document.querySelectorAll(BEATPORT_ELEMENT_LIST_SELECTOR))
      .map((e) => {
        const container = e?.firstElementChild;
        const title = container?.children[0]?.textContent;
        const artist = container?.children[1]?.textContent;
        if (!!artist && !!title) {
          return new Song(title, artist);
        }

        return null;
      })
      .filter((e): e is Song => e !== null);
  }
}
