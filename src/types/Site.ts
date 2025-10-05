import { GenreUrl } from "./genreUrls";
import { Source } from "./source";

export class Site {
    private topLinks: GenreUrl[] = [];
    private hypeLinks: GenreUrl[] = [];
    private readonly url: string;
    constructor(private readonly name: Source) {
        switch (name) {
            case 'Beatport':
                this.url = 'https://beatport.com';
                return;
            case 'Traxsource':
                this.url = 'https://traxsource.com';
                return;
        }
    }

    public getName() {
        return this.name;
    }

    public getUrl() {
        return this.url;
    }
    
    public setTopLinks(topLinks: GenreUrl[]) {
        this.topLinks = topLinks;
    }

    public setHypeLinks(hypeLinks: GenreUrl[]) {
        this.hypeLinks = hypeLinks;
    }

    public getTopLinks(): GenreUrl[] {
        return this.topLinks;
    }

    public getHypeLinks(): GenreUrl[] {
        return this.hypeLinks;
    }
}