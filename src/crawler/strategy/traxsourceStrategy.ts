import { BaseStrategy } from "./baseStrategy";
import { CrawlerStrategy } from "./crawlerStrategy";

export class TraxsourceStrategy extends BaseStrategy implements CrawlerStrategy {
    protected readonly TOP_100_PATH: string = "/top";
    protected readonly GENRE_LINK_SELECTOR: string = '#menuDivGenres a';
    protected readonly GLOBAL_TOP_100_PATH: string = `/top/tracks`;
}