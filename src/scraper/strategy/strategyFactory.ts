import {
  ERROR_INVALID_SITE,
  SOURCE_BEATPORT,
  SOURCE_TRAXSOURCE
} from '../../constants';
import { InputError } from '../../errors';
import { Source } from '../../types/source';
import { BeatportStrategy } from './beatportStrategy';
import { ScraperStrategy } from './scraperStrategy';
import { TraxsourceStrategy } from './traxsourceStrategy';

const STRATEGY_REGISTRY: Record<string, new () => ScraperStrategy> = {
  [SOURCE_BEATPORT]: BeatportStrategy,
  [SOURCE_TRAXSOURCE]: TraxsourceStrategy
};

export const createScraperStrategy = (source: Source): ScraperStrategy => {
  const StrategyClass = STRATEGY_REGISTRY[source];
  if (!StrategyClass) throw new InputError(ERROR_INVALID_SITE);
  return new StrategyClass();
};
