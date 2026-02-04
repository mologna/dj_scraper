import {
  BEATPORT_GENRE_LINK_SELECTOR,
  BEATPORT_GLOBAL_TOP_100_PATH,
  BEATPORT_TOP_100_PATH
} from '../constants';
import { Site } from '../../objects/Site';
import { BaseStrategy } from './baseStrategy';
import { CrawlerStrategy } from './crawlerStrategy';

export class BeatportStrategy extends BaseStrategy implements CrawlerStrategy {
  constructor(site: Site) {
    super(site, {
      top100Path: BEATPORT_TOP_100_PATH,
      genreLinkSelector: BEATPORT_GENRE_LINK_SELECTOR,
      globalTop100Path: BEATPORT_GLOBAL_TOP_100_PATH
    });
  }
}
