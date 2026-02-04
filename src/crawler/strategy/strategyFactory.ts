import {
  ERROR_INVALID_SITE,
  SOURCE_BEATPORT,
  SOURCE_TRAXSOURCE
} from '../../constants';
import { InputError } from '../../errors/inputError';
import { Site } from '../../objects/Site';
import { BeatportStrategy } from './beatportStrategy';
import { CrawlerStrategy } from './crawlerStrategy';
import { TraxsourceStrategy } from './traxsourceStrategy';

export const StrategyFactory: (site: Site) => CrawlerStrategy = (
  site: Site
) => {
  switch (site.getName()) {
    case SOURCE_BEATPORT:
      return new BeatportStrategy(site);
    case SOURCE_TRAXSOURCE:
      return new TraxsourceStrategy(site);
    default:
      throw new InputError(ERROR_INVALID_SITE);
  }
};
