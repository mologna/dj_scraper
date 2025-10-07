import { Song } from './song';

export class Genre {
  private songs: Song[] = [];
  private genre: string;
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

  public setSongs(songs: Song[]) {
    this.songs = songs;
  }

  public getSongs() {
    return this.songs;
  }

  public toString() {
    return `${this.genre} (${this.url})`;
  }
}
