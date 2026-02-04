import * as fs from 'fs';
import * as path from 'path';
import { InputError } from '@src/errors/inputError';
import { ensureDirectory } from '@src/utils/fileUtils';

jest.mock('fs');
jest.mock('path');

const PATH_NEW_DIR = './newdir';
const PATH_EXISTING = './existing';
const PATH_FILE = './file.txt';
const PATH_WITH_EXT = './output.txt';
const PATH_READONLY = './readonly';
const MKDIR_OPTIONS = { recursive: true };
const STAT_IS_DIR = { isDirectory: () => true } as fs.Stats;
const STAT_IS_FILE = { isDirectory: () => false } as fs.Stats;

describe('Utils', () => {
  describe('fileUtils', () => {
    const mockFs = fs as jest.Mocked<typeof fs>;
    const mockPath = path as jest.Mocked<typeof path>;

    beforeEach(() => {
      jest.clearAllMocks();
    });

    describe('ensureDirectory', () => {
      it('creates directory when it does not exist', () => {
        mockFs.existsSync.mockReturnValue(false);
        mockPath.extname.mockReturnValue('');

        ensureDirectory(PATH_NEW_DIR);

        expect(mockFs.mkdirSync).toHaveBeenCalledWith(PATH_NEW_DIR, MKDIR_OPTIONS);
      });

      it('validates existing directory and does not recreate', () => {
        mockFs.existsSync.mockReturnValue(true);
        mockFs.statSync.mockReturnValue(STAT_IS_DIR);
        mockFs.accessSync.mockImplementation(() => {});

        ensureDirectory(PATH_EXISTING);

        expect(mockFs.mkdirSync).not.toHaveBeenCalled();
      });

      it('throws InputError when path exists and is a file', () => {
        mockFs.existsSync.mockReturnValue(true);
        mockFs.statSync.mockReturnValue(STAT_IS_FILE);

        expect(() => ensureDirectory(PATH_FILE)).toThrow(InputError);
      });

      it('throws InputError when new path has file extension', () => {
        mockFs.existsSync.mockReturnValue(false);
        mockPath.extname.mockReturnValue('.txt');

        expect(() => ensureDirectory(PATH_WITH_EXT)).toThrow(InputError);
      });

      it('throws InputError when directory exists but not writable', () => {
        mockFs.existsSync.mockReturnValue(true);
        mockFs.statSync.mockReturnValue(STAT_IS_DIR);
        mockFs.accessSync.mockImplementation(() => {
          throw new Error('Permission denied');
        });

        expect(() => ensureDirectory(PATH_READONLY)).toThrow(InputError);
      });
    });
  });
});
