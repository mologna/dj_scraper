import { JSDOM } from 'jsdom';
import { TraxsourceStrategy } from '@src/scraper/strategy/traxsourceStrategy';

describe('Scraper', () => {
  describe('strategy', () => {
    describe('TraxsourceStrategy', () => {
      it('extracts songs by pairing artists and titles', () => {
        const html = `
          <html><body>
            <div class="trk-cell artists">Header</div>
            <div class="trk-cell artists">Artist One</div>
            <div class="trk-cell artists">Artist Two</div>
            <div class="trk-cell title">Header</div>
            <div class="trk-cell title">Title One</div>
            <div class="trk-cell title">Title Two</div>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;

        const strategy = new TraxsourceStrategy();
        const songs = strategy.execute(document);

        expect(songs).toHaveLength(2);
        expect(songs[0].getTitle()).toBe('Title One');
        expect(songs[0].getArtist()).toBe('Artist One');
        expect(songs[1].getTitle()).toBe('Title Two');
        expect(songs[1].getArtist()).toBe('Artist Two');
      });

      it('skips first row (header) from both artist and title selectors', () => {
        const html = `
          <html><body>
            <div class="trk-cell artists">Header Artist</div>
            <div class="trk-cell artists">Real Artist</div>
            <div class="trk-cell title">Header Title</div>
            <div class="trk-cell title">Real Title</div>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;

        const strategy = new TraxsourceStrategy();
        const songs = strategy.execute(document);

        expect(songs).toHaveLength(1);
        expect(songs[0].getTitle()).toBe('Real Title');
        expect(songs[0].getArtist()).toBe('Real Artist');
      });

      it('returns empty array when no content', () => {
        const html = `
          <html><body>
            <div class="trk-cell artists">Only header</div>
            <div class="trk-cell title">Only header</div>
          </body></html>
        `;
        const document = new JSDOM(html).window.document;

        const strategy = new TraxsourceStrategy();
        const songs = strategy.execute(document);

        expect(songs).toHaveLength(0);
      });
    });
  });
});
