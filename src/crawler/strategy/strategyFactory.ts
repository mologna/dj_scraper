import { Source } from "../../types/source";
import { beatportStrategy } from "./beatportStrategy";
import { CrawlerStrategy } from "./crawlerStrategy";
import { traxsourceStrategy } from "./traxsourceStrategy";

export const StrategyFactory: (source: Source) => CrawlerStrategy = (source: Source) => {
    switch (source) {
        case 'Beatport':
            return beatportStrategy;
        case 'Traxsource':
            return traxsourceStrategy;
    }
}
