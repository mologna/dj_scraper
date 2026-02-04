import { Args, getArgs } from './args';
import { APP_BANNER, BANNER_WIDTH, NEWLINE } from './constants';
import { Driver, OutputDriverFactoryNew } from './drivers';
import { StringUtils } from './utils';

(async () => {
  console.log(StringUtils.bannerWrap(APP_BANNER, BANNER_WIDTH));
  console.log(NEWLINE);
  const args: Args | null = getArgs();
  const driver: Driver = OutputDriverFactoryNew.buildOutputDriver(args);
  await driver.drive();
})();
