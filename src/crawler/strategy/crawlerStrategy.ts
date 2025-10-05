import { Site } from "../../types/Site";

export type CrawlerStrategy = (site: Site, document: Document) => void;