import { BeatportScrape } from "./scraper/beatportScrape";
import { Scrape } from "./scraper/iScrape";
import { Scraper } from "./scraper/scraper";
import { TraxsourceScrape } from "./scraper/traxsourceScrape";
import { Song } from "./song";

console.log("starting");

(async () => {
const scraper = new Scraper('Traxsource');
 const songs: Song[] = await scraper.scrape("https://www.traxsource.com/top/tracks");
 songs.forEach((song, i) => console.log(`${i+1}.\t${song.toString()}`));
})();
