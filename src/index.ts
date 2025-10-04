import { Scraper } from "./scraper/scraper";
import { Song } from "./types/song";

console.log("starting");

(async () => {
const scraper = new Scraper('Traxsource');
 const songs: Song[] = await scraper.scrape("https://www.traxsource.com/top/tracks");
 songs.forEach((song, i) => console.log(`${i+1}.\t${song.toString()}`));
})();
