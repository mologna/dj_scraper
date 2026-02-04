import { JSDOM } from 'jsdom';
import { Site } from '@src/objects/Site';
import { BeatportStrategy } from '@src/crawler/strategy/beatportStrategy';
import { TraxsourceStrategy } from '@src/crawler/strategy/traxsourceStrategy';

const GENRE_ALL = 'All Genres';
const SOURCE_BEATPORT = 'beatport';
const SOURCE_TRAXSOURCE = 'traxsource';
const BEATPORT_BASE_URL = 'https://beatport.com';
const TRAXSOURCE_BASE_URL = 'https://traxsource.com';

describe('Crawler', () => {
  describe('strategy', () => {
    describe('BeatportStrategy', () => {
      it('extracts global top 100 and genre links from document', () => {
        const html = `
          <html><body>
            <a role="menuitem" href="/genre/house">House</a>
            <a role="menuitem" href="/genre/techno">Techno</a>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;
        const site = new Site(SOURCE_BEATPORT);

        const strategy = new BeatportStrategy(site);
        strategy.execute(document);

        const topLinks = site.getTopLinks();
        expect(topLinks).toHaveLength(3);
        expect(topLinks[0].getGenre()).toBe(GENRE_ALL);
        expect(topLinks[0].getUrl()).toBe(`${BEATPORT_BASE_URL}/top-100`);
        expect(topLinks[1].getGenre()).toBe('House');
        expect(topLinks[1].getUrl()).toBe(`${BEATPORT_BASE_URL}/genre/house/top-100`);
        expect(topLinks[2].getGenre()).toBe('Techno');
      });

      it('ignores elements without href or text', () => {
        const html = `
          <html><body>
            <a role="menuitem">No href</a>
            <a role="menuitem" href="/genre/valid">Valid</a>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;
        const site = new Site(SOURCE_BEATPORT);

        const strategy = new BeatportStrategy(site);
        strategy.execute(document);

        const topLinks = site.getTopLinks();
        expect(topLinks).toHaveLength(2);
        expect(topLinks[1].getGenre()).toBe('Valid');
      });

      it('trims whitespace from genre text', () => {
        const html = `
          <html><body>
            <a role="menuitem" href="/genre/trance">  Trance  </a>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;
        const site = new Site(SOURCE_BEATPORT);

        const strategy = new BeatportStrategy(site);
        strategy.execute(document);

        expect(site.getTopLinks()[1].getGenre()).toBe('Trance');
      });
    });

    describe('TraxsourceStrategy', () => {
      it('extracts genres using traxsource selectors', () => {
        const html = `
          <html><body>
            <div id="menuDivGenres">
              <a href="/genre/house">House</a>
              <a href="/genre/techno">Techno</a>
            </div>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;
        const site = new Site(SOURCE_TRAXSOURCE);

        const strategy = new TraxsourceStrategy(site);
        strategy.execute(document);

        const topLinks = site.getTopLinks();
        expect(topLinks).toHaveLength(3);
        expect(topLinks[0].getGenre()).toBe(GENRE_ALL);
        expect(topLinks[0].getUrl()).toBe(`${TRAXSOURCE_BASE_URL}/top/tracks`);
        expect(topLinks[1].getGenre()).toBe('House');
        expect(topLinks[1].getUrl()).toBe(`${TRAXSOURCE_BASE_URL}/genre/house/top`);
      });
    });
  });
});
