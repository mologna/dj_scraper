export interface CrawlerStrategy {
    execute(document: Document): void;
}