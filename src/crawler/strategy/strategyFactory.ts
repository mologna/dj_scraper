import { Site } from "../../objects/Site";
import { BeatportStrategy } from "./beatportStrategy";
import { CrawlerStrategy } from "./crawlerStrategy";
import { TraxsourceStrategy } from "./traxsourceStrategy";

export const StrategyFactory: (site: Site) => CrawlerStrategy = (site: Site) => {
    switch (site.getName()) {
        case 'Beatport':
            return new BeatportStrategy(site);
        case 'Traxsource':
            return new TraxsourceStrategy(site);
    }
}
