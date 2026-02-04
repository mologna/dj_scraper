import { JSDOM } from 'jsdom';
import { fetchWebpage } from '../utils';
import { DocumentLoader } from './documentLoader';

const htmlToDocument = (html: string): Document =>
  new JSDOM(html).window.document;

export class FetchDocumentLoader implements DocumentLoader {
  async loadDocument(url: string): Promise<Document> {
    const html = await fetchWebpage(url);
    return htmlToDocument(html);
  }
}
