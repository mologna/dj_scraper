import { InputError } from '@src/errors/inputError';
import { Site } from '@src/objects/Site';
import { createCrawlerStrategy } from '@src/crawler/strategy/strategyFactory';

const SOURCE_BEATPORT = 'beatport';
const SOURCE_TRAXSOURCE = 'traxsource';

describe('Crawler', () => {
  describe('createCrawlerStrategy', () => {
    it('returns BeatportStrategy for beatport site', () => {
      const site = new Site(SOURCE_BEATPORT);
      const strategy = createCrawlerStrategy(site);

      expect(strategy).toBeDefined();
      expect(strategy.execute).toBeDefined();
    });

    it('returns TraxsourceStrategy for traxsource site', () => {
      const site = new Site(SOURCE_TRAXSOURCE);
      const strategy = createCrawlerStrategy(site);

      expect(strategy).toBeDefined();
      expect(strategy.execute).toBeDefined();
    });

    it('throws InputError for invalid site', () => {
      const site = { getName: () => 'invalid' } as Site;

      expect(() => createCrawlerStrategy(site)).toThrow(InputError);
    });
  });
});
