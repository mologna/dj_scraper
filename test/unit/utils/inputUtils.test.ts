import { keyInSelectWithExitOnEmpty } from '@src/utils/inputUtils';

jest.mock('readline-sync', () => ({
  keyInSelect: jest.fn()
}));

const OPTIONS_THREE = ['a', 'b', 'c'];
const OPTIONS_TWO = ['a', 'b'];
const OPTIONS_XY = ['x', 'y'];
const PROMPT_SELECT = 'Select: ';
const PROMPT_CHOOSE = 'Choose: ';
const DEFAULT_INDEX_ZERO = 0;
const DEFAULT_INDEX_ONE = 1;
const EXIT_CODE = 1;

describe('Utils', () => {
  describe('inputUtils', () => {
    const keyInSelect = require('readline-sync').keyInSelect as jest.Mock;
    const originalExit = process.exit;

    beforeEach(() => {
      jest.clearAllMocks();
      process.exit = jest.fn() as never;
    });

    afterAll(() => {
      process.exit = originalExit;
    });

    describe('keyInSelectWithExitOnEmpty', () => {
      it('returns selected index when valid choice', () => {
        keyInSelect.mockReturnValue(1);

        const result = keyInSelectWithExitOnEmpty(
          OPTIONS_THREE,
          PROMPT_SELECT,
          DEFAULT_INDEX_ZERO
        );

        expect(result).toBe(1);
        expect(process.exit).not.toHaveBeenCalled();
      });

      it('calls process.exit when user selects -1', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        keyInSelect.mockReturnValue(-1);

        keyInSelectWithExitOnEmpty(OPTIONS_TWO, PROMPT_SELECT);

        expect(consoleSpy).toHaveBeenCalled();
        expect(process.exit).toHaveBeenCalledWith(EXIT_CODE);
        consoleSpy.mockRestore();
      });

      it('passes options and prompt to keyInSelect', () => {
        keyInSelect.mockReturnValue(0);

        keyInSelectWithExitOnEmpty(OPTIONS_XY, PROMPT_CHOOSE, DEFAULT_INDEX_ONE);

        expect(keyInSelect).toHaveBeenCalledWith(
          OPTIONS_XY,
          PROMPT_CHOOSE,
          expect.objectContaining({ defaultInput: '1' })
        );
      });
    });
  });
});
