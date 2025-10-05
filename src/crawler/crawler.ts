import { PlaywrightWrapper } from "./playwrightWrapper";
import { JSDOM } from 'jsdom';
import { beatportStrategy } from "./strategy/beatportStrategy";
import { Site } from "../types/Site";

export class Crawler {
    public async crawl() {
        const wrapper = new PlaywrightWrapper();
        const site: Site = new Site('Beatport');
        const html = await wrapper.loadPageHtml(site.getUrl());
        const document = new JSDOM(html).window.document;
        beatportStrategy(site, document);
        await wrapper.unregister();

        console.log("*********************************");
        console.log("----------- Beatport ------------");
        console.log("*********************************");
        console.log("\n");
        console.log("-------- Top 100 Options --------");
        site.getTopLinks().map((u, i)=> console.log(`${i}.\t${u.toString()}`));
    }
}