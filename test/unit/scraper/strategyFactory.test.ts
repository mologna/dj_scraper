import { InputError } from '@src/errors/inputError';
import { createScraperStrategy } from '@src/scraper/strategy/strategyFactory';

const SOURCE_BEATPORT = 'beatport';
const SOURCE_TRAXSOURCE = 'traxsource';

describe('Scraper', () => {
  describe('createScraperStrategy', () => {
    it('returns BeatportStrategy for beatport source', () => {
      const strategy = createScraperStrategy(SOURCE_BEATPORT);

      expect(strategy).toBeDefined();
      expect(strategy.execute).toBeDefined();
    });

    it('returns TraxsourceStrategy for traxsource source', () => {
      const strategy = createScraperStrategy(SOURCE_TRAXSOURCE);

      expect(strategy).toBeDefined();
      expect(strategy.execute).toBeDefined();
    });

    it('throws InputError for invalid source', () => {
      expect(() => createScraperStrategy('invalid' as never)).toThrow(
        InputError
      );
    });
  });
});
