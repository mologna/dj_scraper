import { Crawler } from "../crawler/crawler";
import { Genre } from "../objects/genre";
import { Site } from "../objects/Site";
import { Song } from "../objects/song";
import { Scraper } from "../scraper/scraper";
import { Source } from "../types/source";
import * as fs from 'fs';

export class FileOutputDriver {
    constructor(private readonly source: Source, private readonly outputDirectory: string) {}
    public async drive() {
    this.reInitialize();
    const site: Site = new Site(this.source);
    await this.addGenresToSite(site);
    await this.addTop100SongsToGenre(site);
    this.outputAllSiteGenresTop100ToFile(site);
    }

    private reInitialize() {
    const options = {
        recursive: true
    };

    fs.rmSync(this.outputDirectory, options);
    fs.mkdirSync(this.outputDirectory, options);
    }

    private async addGenresToSite(site: Site): Promise<void> {
        const crawler = new Crawler();
        await crawler.crawl(site);
    }

    private async addTop100SongsToGenre(site: Site): Promise<void> {
        const scraper: Scraper = new Scraper(site.getName());
        await site.getTopLinks().forEach(async (genreTop100: Genre) => {
            const songs: Song[] = await scraper.scrape(genreTop100.getUrl());
            genreTop100.setSongs(songs);
        });
    }

    private outputAllSiteGenresTop100ToFile(site: Site) {
        site.getTopLinks().filter(g => g.getSongs().length === 0).forEach(this.outputGenreTop100ToFile.bind(this));
    }

    private outputGenreTop100ToFile(genreTop100: Genre) {
        const songs: Song[] = genreTop100.getSongs();
        const filepath = `${this.outputDirectory}/${genreTop100.getFileFriendlyGenre()}.txt`;
        const content = songs.map((val, i) => `${i}.\t ${val.toString()}`).join('\r\n');
        fs.writeFileSync(filepath, content);
    }
}