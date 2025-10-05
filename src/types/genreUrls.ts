export class GenreUrl {
    constructor(private readonly genre: string, private readonly url: string) {

    }

    public getGenre() {
        return this.genre;
    }

    public getUrl() {
        return this.url;
    }

    public toString() {
        return `${this.genre} (${this.url})`;
    }
}