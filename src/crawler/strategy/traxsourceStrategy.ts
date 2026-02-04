import {
  TRAXSOURCE_GENRE_LINK_SELECTOR,
  TRAXSOURCE_GLOBAL_TOP_100_PATH,
  TRAXSOURCE_TOP_100_PATH
} from '../constants';
import { Site } from '../../objects/Site';
import { BaseStrategy } from './baseStrategy';
import { CrawlerStrategy } from './crawlerStrategy';

export class TraxsourceStrategy extends BaseStrategy implements CrawlerStrategy {
  constructor(site: Site) {
    super(site, {
      top100Path: TRAXSOURCE_TOP_100_PATH,
      genreLinkSelector: TRAXSOURCE_GENRE_LINK_SELECTOR,
      globalTop100Path: TRAXSOURCE_GLOBAL_TOP_100_PATH
    });
  }
}
