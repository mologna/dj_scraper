import { GenreUrl } from "../../types/genreUrls";
import { Site } from "../../types/Site";
import { CrawlerStrategy } from "./crawlerStrategy";

export const beatportStrategy: CrawlerStrategy = (site: Site, document: Document) => {
    const top100GenreUrls: GenreUrl[] = [];
    const hype100GenreUrls: GenreUrl[] = [];
    document.querySelectorAll('[role="menuitem"]').forEach(e => {
        const link = e.getAttribute('href');
        if (e.textContent && link) {
            const top100Link = `https://beatport.com${link}/top-100`;
            const hype100Link = `https://beatport.com${link}/hype-100`;
            top100GenreUrls.push(new GenreUrl(e.textContent, top100Link));
            hype100GenreUrls.push(new GenreUrl(e.textContent, hype100Link));
        }
    });
    site.setTopLinks(top100GenreUrls);
    site.setHypeLinks(hype100GenreUrls);
}