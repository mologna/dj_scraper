import { getFileDateString } from '@src/utils/timeUtils';

const DATE_ISO_1 = '2024-06-15T14:30:00Z';
const DATE_ISO_2 = '2024-01-01T12:00:00Z';
const YEAR_PATTERN = /\d{4}/;

describe('Utils', () => {
  describe('timeUtils', () => {
    describe('getFileDateString', () => {
      it('returns formatted date string', () => {
        const result = getFileDateString(new Date(DATE_ISO_1));

        expect(typeof result).toBe('string');
        expect(result.length).toBeGreaterThan(0);
      });

      it('includes date components', () => {
        const result = getFileDateString(new Date(DATE_ISO_2));

        expect(result).toMatch(/\d/);
        expect(result).toMatch(YEAR_PATTERN);
      });
    });
  });
});
