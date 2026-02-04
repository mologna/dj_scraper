import { chromium, Browser } from 'playwright';
import { PageLoader } from './pageLoader';
import { PLAYWRIGHT_HEADLESS, PLAYWRIGHT_LOAD_STATE } from './constants';

export class PlaywrightWrapper implements PageLoader {
  private browser: Browser | undefined;

  async loadPageHtml(url: string): Promise<string> {
    if (!this.browser) {
      this.browser = await chromium.launch({ headless: PLAYWRIGHT_HEADLESS });
    }

    const page = await this.browser!.newPage();
    await page.goto(url);
    await page.waitForLoadState(PLAYWRIGHT_LOAD_STATE);
    const html = await page.evaluate(() => document.documentElement.outerHTML);
    await page.close();
    return html;
  }

  async close(): Promise<void> {
    await this.browser?.close();
    this.browser = undefined;
  }
}
