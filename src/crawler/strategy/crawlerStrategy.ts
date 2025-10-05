import { Site } from "../../types/Site";

export type CrawlerStrategy = (site: Site, document: Document) => void;

export interface NewCrawlerStrategy {
    execute(document: Document): void;
}