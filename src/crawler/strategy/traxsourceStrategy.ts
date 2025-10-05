import { GenreUrl } from "../../types/genreUrls";
import { Site } from "../../types/Site";
import { CrawlerStrategy } from "./crawlerStrategy";

const GENRE_ELEMENT_SELECTOR = '#menuDivGenres a';
const TOP_100_PATH = "/top";
// const HYPE_100_PATH = "/hype-100";

export const traxsourceStrategy: CrawlerStrategy = (site: Site, document: Document) => {
    const globalTop100: GenreUrl = new GenreUrl("All Genres", `${site.getUrl()}${TOP_100_PATH}/tracks`);
    const top100GenreUrls: GenreUrl[] = [globalTop100];
    const hype100GenreUrls: GenreUrl[] = [];
    document.querySelectorAll(GENRE_ELEMENT_SELECTOR).forEach(e => {
        const link = e.getAttribute('href');
        if (e.textContent && link) {
            const top100Link = `${site.getUrl()}${link}${TOP_100_PATH}`;
            // const hype100Link = `${site.getUrl()}${link}${HYPE_100_PATH}`;
            top100GenreUrls.push(new GenreUrl(e.textContent, top100Link));
            // hype100GenreUrls.push(new GenreUrl(e.textContent, hype100Link));
        }
    });
    site.setTopLinks(top100GenreUrls);
    site.setHypeLinks(hype100GenreUrls);
}