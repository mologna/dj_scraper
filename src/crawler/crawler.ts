import { PlaywrightWrapper } from "./playwrightWrapper";
import { JSDOM } from 'jsdom';
import { Site } from "../types/Site";
import { Source } from "../types/source";
import { CrawlerStrategy, NewCrawlerStrategy } from "./strategy/crawlerStrategy";
import { StrategyFactory } from "./strategy/strategyFactory";

export class Crawler {
    constructor(private readonly source: Source) {

    }
    public async crawl(): Promise<Site> {
        const wrapper = new PlaywrightWrapper();
        const site: Site = new Site(this.source);
        const html = await wrapper.loadPageHtml(site.getUrl());
        const document = new JSDOM(html).window.document;
        const strategy: NewCrawlerStrategy = StrategyFactory(site);
        strategy.execute(document);
        await wrapper.unregister();
        return site;
    }
}