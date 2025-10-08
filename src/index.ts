import { getArgs } from './args';
import { NewArgs } from './args/args';
import { Driver, getOutputDriver } from './drivers';

console.log('starting!');

(async () => {
  const input: NewArgs = getArgs();
  const driver: Driver = getOutputDriver(
    input.outputType,
    input.source,
    input.directory
  );
  await driver.drive();
})();
