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

const STRATEGY_REGISTRY: Record<string, new (site: Site) => CrawlerStrategy> = {
  [SOURCE_BEATPORT]: BeatportStrategy,
  [SOURCE_TRAXSOURCE]: TraxsourceStrategy
};

export const createCrawlerStrategy = (site: Site): CrawlerStrategy => {
  const StrategyClass = STRATEGY_REGISTRY[site.getName()];
  if (!StrategyClass) throw new InputError(ERROR_INVALID_SITE);
  return new StrategyClass(site);
};
