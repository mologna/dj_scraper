import { InputError } from '../../errors/inputError';
import { Site } from '../../objects/Site';
import { BeatportStrategy } from './beatportStrategy';
import { CrawlerStrategy } from './crawlerStrategy';
import { TraxsourceStrategy } from './traxsourceStrategy';

export const StrategyFactory: (site: Site) => CrawlerStrategy = (
  site: Site
) => {
  switch (site.getName()) {
    case 'beatport':
      return new BeatportStrategy(site);
    case 'traxsource':
      return new TraxsourceStrategy(site);
    default:
      throw new InputError('Invalid site provided!');
  }
};
