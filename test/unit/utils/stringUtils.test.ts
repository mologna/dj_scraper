import { bannerWrap, uppercaseFirst } from '@src/utils/stringUtils';

const NEWLINE = '\r\n';
const BANNER_WIDTH_SMALL = 10;
const BANNER_WIDTH_LARGE = 20;
const ASTERISK_LINE = '*'.repeat(BANNER_WIDTH_SMALL);
const CONTENT_SHORT = 'Test';
const CONTENT_LONG = 'Hello';
const BANNER_LINE_COUNT = 3;

describe('Utils', () => {
  describe('stringUtils', () => {
    describe('bannerWrap', () => {
      it('wraps content with asterisk lines and centered title', () => {
        const result = bannerWrap(CONTENT_SHORT, BANNER_WIDTH_SMALL);

        expect(result).toContain(ASTERISK_LINE);
        expect(result).toContain(CONTENT_SHORT);
        expect(result.split(NEWLINE)).toHaveLength(BANNER_LINE_COUNT);
      });

      it('uses specified width for all lines', () => {
        const result = bannerWrap(CONTENT_LONG, BANNER_WIDTH_LARGE);
        const lines = result.split(NEWLINE);

        expect(lines[0].length).toBe(BANNER_WIDTH_LARGE);
        expect(lines[1].length).toBe(BANNER_WIDTH_LARGE);
        expect(lines[2].length).toBe(BANNER_WIDTH_LARGE);
      });
    });

    describe('uppercaseFirst', () => {
      it('capitalizes first character', () => {
        expect(uppercaseFirst('hello')).toBe('Hello');
      });

      it('returns empty string for empty input', () => {
        expect(uppercaseFirst('')).toBe('');
      });

      it('leaves single character capitalized', () => {
        expect(uppercaseFirst('a')).toBe('A');
      });

      it('preserves rest of string', () => {
        expect(uppercaseFirst('beatport')).toBe('Beatport');
      });
    });
  });
});
