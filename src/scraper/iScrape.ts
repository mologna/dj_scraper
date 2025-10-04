import { Song } from "../song";

export interface Scrape {
    scrape(url: string): Promise<Song[]>;
}