import { Song } from '../../objects/song';
export type ScraperStrategy = (document: Document) => Song[];
