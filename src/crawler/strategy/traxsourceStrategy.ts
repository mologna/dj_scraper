import {
  TRAXSOURCE_GENRE_LINK_SELECTOR,
  TRAXSOURCE_GLOBAL_TOP_100_PATH,
  TRAXSOURCE_TOP_100_PATH
} from '../constants';
import { BaseStrategy } from './baseStrategy';
import { CrawlerStrategy } from './crawlerStrategy';

export class TraxsourceStrategy
  extends BaseStrategy
  implements CrawlerStrategy
{
  protected readonly TOP_100_PATH: string = TRAXSOURCE_TOP_100_PATH;
  protected readonly GENRE_LINK_SELECTOR: string = TRAXSOURCE_GENRE_LINK_SELECTOR;
  protected readonly GLOBAL_TOP_100_PATH: string = TRAXSOURCE_GLOBAL_TOP_100_PATH;
}
