import { Args, getArgs } from './args';
import { Driver, OutputDriverFactoryNew } from './drivers';
import { StringUtils } from './utils';

(async () => {
  console.log(
    StringUtils.bannerWrap('DJ 100 Scraper - Written by Andrew Molony', 100)
  );
  console.log('\r\n');
  const args: Args | null = getArgs();
  const driver: Driver = OutputDriverFactoryNew.buildOutputDriver(args);
  await driver.drive();
})();
