import { SOURCE_BEATPORT, SOURCE_TRAXSOURCE } from '../constants';

export const sources = [SOURCE_BEATPORT, SOURCE_TRAXSOURCE] as const as string[];
export type Source = (typeof sources)[number];
