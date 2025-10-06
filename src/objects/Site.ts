import { Genre } from "./genre";
import { Source } from "../types/source";
import { SourceUrls } from "../types/sourceUrls";

export class Site {
    private topLinks: Genre[] = [];
    private hypeLinks: Genre[] = [];
    constructor(private readonly name: Source) {
    }

    public getName() {
        return this.name;
    }

    public getUrl() {
        return SourceUrls[this.name];
    }
    
    public setTopLinks(topLinks: Genre[]) {
        this.topLinks = topLinks;
    }

    public setHypeLinks(hypeLinks: Genre[]) {
        this.hypeLinks = hypeLinks;
    }

    public getTopLinks(): Genre[] {
        return this.topLinks;
    }

    public getHypeLinks(): Genre[] {
        return this.hypeLinks;
    }
}