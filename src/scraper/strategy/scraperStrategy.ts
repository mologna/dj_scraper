import { Song } from "../../song";

export type ScraperStrategy = (document: Document) => Song[];
