import { NetworkError } from '../errors';

export const fetchWebpage = async (url: string) => {
  const fetchResult: Response = await fetch(url, {
    headers: {
      Accept: 'text/html'
    }
  });
  if (!fetchResult.ok) {
    throw new NetworkError(fetchResult);
  }

  return fetchResult.text();
};
