import {
  BEATPORT_GENRE_LINK_SELECTOR,
  BEATPORT_GLOBAL_TOP_100_PATH,
  BEATPORT_TOP_100_PATH
} from '../constants';
import { BaseStrategy } from './baseStrategy';
import { CrawlerStrategy } from './crawlerStrategy';

export class BeatportStrategy extends BaseStrategy implements CrawlerStrategy {
  protected readonly TOP_100_PATH: string = BEATPORT_TOP_100_PATH;
  protected readonly GENRE_LINK_SELECTOR: string = BEATPORT_GENRE_LINK_SELECTOR;
  protected readonly GLOBAL_TOP_100_PATH: string = BEATPORT_GLOBAL_TOP_100_PATH;
}
