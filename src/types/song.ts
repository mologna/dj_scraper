export class Song {
    private artists: Array<string>;
    constructor(private title: string, private artist: string) {
        this.artists = artist.split(",");
    }

    public setTitle(title: string) {
        this.title = title;
    }

    public setArtist(artist: string) {
        this.artist = artist;
        this.artists = artist.split(", ");
    }

    public setArtists(artists: Array<string>) {
        this.artists = artists;
        this.artist = artists.join(", ");
    }

    public getTitle() {
        return this.title;
    }

    public getArtist() {
        return this.artist;
    }

    public getArtists() {
        return this.artists;
    }

    public toString() {
        return `${this.artist} - ${this.title}`;
    }
}