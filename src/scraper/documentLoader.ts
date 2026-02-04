export interface DocumentLoader {
  loadDocument(url: string): Promise<Document>;
}
