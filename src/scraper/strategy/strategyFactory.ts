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

export const StrategyFactory: (source: Source) => ScraperStrategy = (
  source: Source
) => {
  switch (source) {
    case SOURCE_BEATPORT:
      return BeatportStrategy;
    case SOURCE_TRAXSOURCE:
      return TraxsourceStrategy;
    default:
      throw new InputError(ERROR_INVALID_SITE);
  }
};
