import { Song } from "../../types/song";
export type ScraperStrategy = (document: Document) => Song[];
