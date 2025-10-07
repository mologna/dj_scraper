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
