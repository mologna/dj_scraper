import { BaseStrategy } from "./baseStrategy";
import { NewCrawlerStrategy } from "./crawlerStrategy";

export class TraxsourceStrategy extends BaseStrategy implements NewCrawlerStrategy {
    protected readonly TOP_100_PATH: string = "/top";
    protected readonly GENRE_LINK_SELECTOR: string = '#menuDivGenres a';
    protected readonly GLOBAL_TOP_100_PATH: string = `/top/tracks`;
}