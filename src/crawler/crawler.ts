import { PlaywrightWrapper } from "./playwrightWrapper";
import { JSDOM } from 'jsdom';
import { Site } from "../objects/Site";
import { Source } from "../types/source";
import { CrawlerStrategy } from "./strategy/crawlerStrategy";
import { StrategyFactory } from "./strategy/strategyFactory";

export class Crawler {
    public async crawl(site: Site): Promise<void> {
        const wrapper = new PlaywrightWrapper();
        const html = await wrapper.loadPageHtml(site.getUrl());
        const document = new JSDOM(html).window.document;
        const strategy: CrawlerStrategy = StrategyFactory(site);
        strategy.execute(document);
        await wrapper.unregister();
    }
}