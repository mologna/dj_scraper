import { bannerWrap } from '../utils/bannerWrap';
import { getFileDateString } from '../utils/time';
import { uppercaseFirst } from '../utils/uppercaseFirst';
import { Song } from './song';

export class Genre {
  private songs: Song[] = [];
  private readonly genre: string;
  private dateScraped?: Date;

  constructor(
    genre: string,
    private readonly url: string
  ) {
    this.genre = genre.replaceAll(' / ', '/');
  }

  public getGenre() {
    return this.genre;
  }

  public getUrl() {
    return this.url;
  }

  public getFileFriendlyGenre() {
    return this.getGenre()
      .split('/')
      .map((split) => split.trim())
      .join(' or ');
  }

  public getSongOutput(siteName: string, displayFooter?: boolean): string {
    const shouldDisplayFooter = displayFooter === undefined || displayFooter;
    const title = `${uppercaseFirst(siteName)} ${this.getGenre()} Top 100`;
    const titleBanner = bannerWrap(title, 100);
    const top100List = this.getSongs()
      .map((val, i) => `${i + 1}.\t\t${val.toString()}`)
      .join('\r\n');
    const footer = `Scraped from ${this.getUrl()} on ${getFileDateString(this.getDateScraped()!)}`;
    return `${titleBanner}\r\n${top100List}\r\n\r\n${shouldDisplayFooter ? footer : ''}`;
  }

  public setSongs(songs: Song[], dateScraped?: Date) {
    this.songs = songs;
    if (dateScraped) {
      this.dateScraped = dateScraped;
    }
  }

  public setDateScraped(date: Date) {
    this.dateScraped = date;
  }

  public getDateScraped(): Date | undefined {
    return this.dateScraped;
  }

  public getSongs() {
    return this.songs;
  }

  public toString() {
    return `${this.genre} (${this.url})`;
  }
}
