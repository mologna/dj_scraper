import { BaseStrategy } from "./baseStrategy";
import { CrawlerStrategy } from "./crawlerStrategy";

export class BeatportStrategy extends BaseStrategy implements CrawlerStrategy {
    protected readonly TOP_100_PATH: string = "/top-100";
    protected readonly GENRE_LINK_SELECTOR: string = '[role="menuitem"]';
    protected readonly GLOBAL_TOP_100_PATH: string = `/top-100`;
}