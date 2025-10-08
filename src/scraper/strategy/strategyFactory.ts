import { InputError } from '../../errors/inputError';
import { Source } from '../../types/source';
import { BeatportStrategy } from './beatportStrategy';
import { ScraperStrategy } from './scraperStrategy';
import { TraxsourceStrategy } from './traxsourceStrategy';

export const StrategyFactory: (source: Source) => ScraperStrategy = (
  source: Source
) => {
  switch (source) {
    case 'beatport':
      return BeatportStrategy;
    case 'traxsource':
      return TraxsourceStrategy;
    default:
      throw new InputError('Invalid site provided!');
  }
};
