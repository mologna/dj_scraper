import {
  BANNER_WIDTH,
  GENRE_FILE_SEPARATOR,
  GENRE_SEPARATOR,
  NEWLINE,
  TOP_100_LABEL
} from '../constants';
import { StringUtils, getFileDateString } from '../utils';
import { Song } from './song';

export class Genre {
  private songs: Song[] = [];
  private readonly genre: string;
  private dateScraped?: Date;

  constructor(
    genre: string,
    private readonly url: string
  ) {
    this.genre = genre.replaceAll(GENRE_SEPARATOR, '/');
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
      .join(GENRE_FILE_SEPARATOR);
  }

  public getSongOutput(siteName: string, displayFooter?: boolean): string {
    const shouldDisplayFooter = displayFooter === undefined || displayFooter;
    const title = `${StringUtils.uppercaseFirst(siteName)} ${this.getGenre()} ${TOP_100_LABEL}`;
    const titleBanner = StringUtils.bannerWrap(title, BANNER_WIDTH);
    const top100List = this.getSongs()
      .map((val, i) => `${i + 1}.\t${val.toString()}`)
      .join(NEWLINE);
    const footer = `Scraped from ${this.getUrl()} on ${getFileDateString(this.getDateScraped()!)}`;
    return `${titleBanner}${NEWLINE}${top100List}${NEWLINE}${NEWLINE}${shouldDisplayFooter ? footer : ''}`;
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
