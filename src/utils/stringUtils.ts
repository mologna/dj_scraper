import { NEWLINE } from '../constants';

const padCenter = (input: string, width: number, pad: string): string => {
  if (input.length >= width - 2) return input;
  const padded = ` ${input} `;
  const half = padded.length / 2 + width / 2;
  return padded.padStart(half, pad).padEnd(width, pad);
};

export const bannerWrap = (content: string, width: number): string => {
  const line = '*'.padEnd(width, '*');
  const title = padCenter(` ${content} `, width, '-');
  return `${line}${NEWLINE}${title}${NEWLINE}${line}`;
};

export const uppercaseFirst = (s: string): string =>
  (s.at(0)?.toUpperCase() ?? '') + s.slice(1);
