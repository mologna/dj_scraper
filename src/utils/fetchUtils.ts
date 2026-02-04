import { CONTENT_TYPE_HTML } from '../constants';
import { NetworkError } from '../errors';

export const fetchWebpage = async (url: string): Promise<string> => {
  const res = await fetch(url, { headers: { Accept: CONTENT_TYPE_HTML } });
  if (!res.ok) throw new NetworkError(res);
  return res.text();
};
