import { padCenter } from './padCenter';

export const bannerWrap = (content: string, width: number) => {
  const asteriskString = '*'.padEnd(width, '*');
  const bannerTitle = padCenter(` ${content} `, width, '-');
  return `${asteriskString}\r\n${bannerTitle}\r\n${asteriskString}`;
};
