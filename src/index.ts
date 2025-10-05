// import { Crawler } from "./crawler/crawler";
import { Scraper } from "./scraper/scraper";
import { Song } from "./types/song";
import { chromium } from "playwright";
import { JSDOM } from 'jsdom';
import { Crawler } from "./crawler/crawler";

console.log("starting");



// (async () => {
//     const launchOptions = {
//         headless: true
//     };

//     const browser = await chromium.launch(launchOptions);
//     const context = await browser.newContext()
//    const page = await context.newPage()
//    await page.goto("https://beatport.com");
//    await page.waitForLoadState("networkidle");
// //    page.get
//    const html: string = await page.evaluate(() => {
//   // Runs inside the actual page
//   return document.documentElement.outerHTML
// });
//     const dom = new JSDOM(html);
//     const document = dom.window.document;
//     document.querySelectorAll('ul.dropdown_menu li a').forEach(e => console.log(e.getAttribute('href')));
//    await browser.close();
// // s
// })();

(async () => {
    const crawler = new Crawler();
    await crawler.crawl();
    
    // const crawler = new Crawler()
    // await crawler.crawl();
    // await (new Crawler()).compileUrls();
// const scraper = new Scraper('Traxsource');
//  const songs: Song[] = await scraper.scrape("https://www.traxsource.com/top/tracks");
//  songs.forEach((song, i) => console.log(`${i+1}.\t${song.toString()}`));
})();
