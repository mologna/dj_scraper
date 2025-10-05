import { GenreUrl } from "../../types/genreUrls";
import { Site } from "../../types/Site";
import { NewCrawlerStrategy } from "./crawlerStrategy";

export abstract class BaseStrategy implements NewCrawlerStrategy {
    protected abstract readonly TOP_100_PATH: string;
    protected abstract readonly GENRE_LINK_SELECTOR: string;
    protected abstract readonly GLOBAL_TOP_100_PATH: string;
    constructor(private readonly site: Site) {

    }

    public execute(document: Document) {
        const globalTop100: GenreUrl = new GenreUrl("All Genres", `${this.site.getUrl()}${this.GLOBAL_TOP_100_PATH}`);
        const top100GenreUrls: GenreUrl[] = [globalTop100];
        document.querySelectorAll(this.GENRE_LINK_SELECTOR).forEach(e => {
            const link = e.getAttribute('href');
            if (e.textContent && link) {
                const top100Link = `${this.site.getUrl()}${link}${this.TOP_100_PATH}`;
                top100GenreUrls.push(new GenreUrl(e.textContent, top100Link));
            }
        });
        this.site.setTopLinks(top100GenreUrls);
    }
}