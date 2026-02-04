import { JSDOM } from 'jsdom';
import { BeatportStrategy } from '@src/scraper/strategy/beatportStrategy';

describe('Scraper', () => {
  describe('strategy', () => {
    describe('BeatportStrategy', () => {
      it('extracts songs from document with title and artist', () => {
        const html = `
          <html><body>
            <div class="cell title">
              <div><span>Song One</span><span>Artist One</span></div>
            </div>
            <div class="cell title">
              <div><span>Song Two</span><span>Artist Two</span></div>
            </div>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;

        const strategy = new BeatportStrategy();
        const songs = strategy.execute(document);

        expect(songs).toHaveLength(2);
        expect(songs[0].getTitle()).toBe('Song One');
        expect(songs[0].getArtist()).toBe('Artist One');
        expect(songs[1].getTitle()).toBe('Song Two');
        expect(songs[1].getArtist()).toBe('Artist Two');
      });

      it('filters out elements without both artist and title', () => {
        const html = `
          <html><body>
            <div class="cell title">
              <div><span>Valid Title</span><span>Valid Artist</span></div>
            </div>
            <div class="cell title">
              <div><span>No Artist</span></div>
            </div>
            <div class="cell title">
              <div><span></span><span>No Title</span></div>
            </div>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;

        const strategy = new BeatportStrategy();
        const songs = strategy.execute(document);

        expect(songs).toHaveLength(1);
        expect(songs[0].getTitle()).toBe('Valid Title');
        expect(songs[0].getArtist()).toBe('Valid Artist');
      });

      it('returns empty array when no matching elements', () => {
        const html = `
          <html><body>
            <div class="other-class">No match</div>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;

        const strategy = new BeatportStrategy();
        const songs = strategy.execute(document);

        expect(songs).toHaveLength(0);
      });
    });
  });
});
