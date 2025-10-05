import { PlaywrightWrapper } from "./playwrightWrapper";
import { JSDOM } from 'jsdom';
import { beatportStrategy } from "./strategy/beatportStrategy";
import { Site } from "../types/Site";
import { Source } from "../types/source";

export class Crawler {
    constructor(private readonly source: Source) {

    }
    public async crawl(): Promise<Site> {
        const wrapper = new PlaywrightWrapper();
        const site: Site = new Site(this.source);
        const html = await wrapper.loadPageHtml(site.getUrl());
        const document = new JSDOM(html).window.document;
        beatportStrategy(site, document);
        await wrapper.unregister();
        return site;
    }
}