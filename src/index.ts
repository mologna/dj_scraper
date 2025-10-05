import { Crawler } from "./crawler/crawler";
import { Scraper } from "./scraper/scraper";
import { Site } from "./types/Site";
import { Song } from "./types/song";
import { Source } from "./types/source";
import fs from 'fs';

console.log("starting");
const outputDirectory = './output';

(async () => {
    const source: Source = 'Beatport';
    const crawler = new Crawler(source);
    const site: Site = await crawler.crawl();
    console.log("*********************************");
    console.log("----------- Beatport ------------");
    console.log("*********************************");
    site.getTopLinks().map((u, i)=> console.log(`${i}.\t${u.toString()}`));
    const scraper: Scraper = new Scraper('Beatport');
    fs.mkdirSync(outputDirectory, {
        recursive: true
    });
    site.getTopLinks().forEach(async (topLink) => {
        const songs: Song[] = await scraper.scrape(topLink.getUrl());
        if (songs.length <= 1) {
            return;
        }
        const filepath = `${outputDirectory}/${topLink.getFileFriendlyGenre()}.txt`;
        const content = songs.map((val, i) => `${i}.\t ${val.toString()}`).join('\r\n');
        fs.writeFileSync(filepath, content);
    });
})();
