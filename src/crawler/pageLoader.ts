export interface PageLoader {
  loadPageHtml(url: string): Promise<string>;
  close(): Promise<void>;
}
