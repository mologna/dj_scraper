import { Song } from '../../objects/song';

export interface ScraperStrategy {
  execute(document: Document): Song[];
}
