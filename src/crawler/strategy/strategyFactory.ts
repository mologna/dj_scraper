import { Site } from "../../types/Site";
import { BeatportStrategy } from "./beatportStrategy";
import { NewCrawlerStrategy } from "./crawlerStrategy";
import { TraxsourceStrategy } from "./traxsourceStrategy";

export const StrategyFactory: (site: Site) => NewCrawlerStrategy = (site: Site) => {
    switch (site.getName()) {
        case 'Beatport':
            return new BeatportStrategy(site);
        case 'Traxsource':
            return new TraxsourceStrategy(site);
    }
}
