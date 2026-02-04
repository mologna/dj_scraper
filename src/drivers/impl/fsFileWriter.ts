import * as fs from 'fs';
import { FileWriter } from '../fileWriter';

export class FsFileWriter implements FileWriter {
  writeFile(path: string, content: string): void {
    fs.writeFileSync(path, content);
  }
}
