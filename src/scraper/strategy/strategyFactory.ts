import { Source } from "../../types/source";
import { BeatportStrategy } from "./beatportStrategy";
import { ScraperStrategy } from "./scraperStrategy";
import { TraxsourceStrategy } from "./traxsourceStrategy";

export const StrategyFactory: (source: Source) => ScraperStrategy = (source: Source) => {
    switch (source) {
        case 'Beatport':
            return BeatportStrategy;
        case 'Traxsource':
            return TraxsourceStrategy;
    }
}
