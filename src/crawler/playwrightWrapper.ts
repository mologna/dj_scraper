import { chromium, Browser } from "playwright";

export class PlaywrightWrapper {
    private chromiumBrowser: Browser | undefined;
    public async initialize(): Promise<void> {
        this.chromiumBrowser = await chromium.launch({
            headless: true
        });
    }

    public isInitialized(): boolean {
        return !!this.chromiumBrowser;
    }

    public async unregister(): Promise<void> {
        if (!!this.chromiumBrowser) {
            this.chromiumBrowser.close();
        }
    }

    public async loadPageHtml(url: string): Promise<string> {
    if (!this.isInitialized()) {
        await this.initialize();
    }
    
    const page = await this.chromiumBrowser!.newPage()
    await page.goto(url);
    await page.waitForLoadState("networkidle");
    const result: string = await page.evaluate(() => {
        return document.documentElement.outerHTML
    });
    await page.close();
    return result;
    }
}