import { getArgs } from './args';
import { APP_BANNER, BANNER_WIDTH, NEWLINE } from './constants';
import { Driver, OutputDriverFactoryNew } from './drivers';
import { bannerWrap } from './utils';

(async () => {
  console.log(bannerWrap(APP_BANNER, BANNER_WIDTH));
  console.log(NEWLINE);
  const args = getArgs();
  const driver = OutputDriverFactoryNew.buildOutputDriver(args);
  await driver.drive();
})();
