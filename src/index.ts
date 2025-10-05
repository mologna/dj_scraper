import { Crawler } from "./crawler/crawler";
import { Site } from "./types/Site";

console.log("starting");


(async () => {
    const crawler = new Crawler();
    const site: Site = await crawler.crawl();
            console.log("*********************************");
        console.log("----------- Beatport ------------");
        console.log("*********************************");
        console.log("\n");
        console.log("-------- Top 100 Options --------");
        site.getTopLinks().map((u, i)=> console.log(`${i}.\t${u.toString()}`));
})();
