import { PlaywrightWrapper } from "./playwrightWrapper";
import { JSDOM } from 'jsdom';
import { beatportStrategy } from "./strategy/beatportStrategy";
import { Site } from "../types/Site";

export class Crawler {
    public async crawl(): Promise<Site> {
        const wrapper = new PlaywrightWrapper();
        const site: Site = new Site('Beatport');
        const html = await wrapper.loadPageHtml(site.getUrl());
        const document = new JSDOM(html).window.document;
        beatportStrategy(site, document);
        await wrapper.unregister();
        return site;
    }
}