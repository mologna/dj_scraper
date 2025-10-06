import { Source } from './types/source';
import { FileOutputDriver } from './drivers/fileOutputDriver';
import { getArgs } from './args';
import { NewArgs } from './args/args';

console.log('starting');

(async () => {
  const input: NewArgs = getArgs();
  if (input.outputType === 'file') {
    const driver = new FileOutputDriver(input.source, input.directory);
    await driver.drive();
  }
})();
