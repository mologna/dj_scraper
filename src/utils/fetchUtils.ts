import { CONTENT_TYPE_HTML } from '../constants';
import { NetworkError } from '../errors';

export const fetchWebpage = async (url: string) => {
  const fetchResult: Response = await fetch(url, {
    headers: {
      Accept: CONTENT_TYPE_HTML
    }
  });
  if (!fetchResult.ok) {
    throw new NetworkError(fetchResult);
  }

  return fetchResult.text();
};
