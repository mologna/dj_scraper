import { Genre } from "../../objects/genre";
import { Site } from "../../objects/Site";
import { CrawlerStrategy } from "./crawlerStrategy";

export abstract class BaseStrategy implements CrawlerStrategy {
    protected abstract readonly TOP_100_PATH: string;
    protected abstract readonly GENRE_LINK_SELECTOR: string;
    protected abstract readonly GLOBAL_TOP_100_PATH: string;
    constructor(private readonly site: Site) {}

    public execute(document: Document) {
        const globalTop100: Genre = new Genre("All Genres", `${this.site.getUrl()}${this.GLOBAL_TOP_100_PATH}`);
        const top100GenreUrls: Genre[] = [globalTop100];
        document.querySelectorAll(this.GENRE_LINK_SELECTOR).forEach(e => {
            const link = e.getAttribute('href');
            if (e.textContent && link) {
                const top100Link = `${this.site.getUrl()}${link}${this.TOP_100_PATH}`;
                top100GenreUrls.push(new Genre(e.textContent, top100Link));
            }
        });
        this.site.setTopLinks(top100GenreUrls);
    }
}