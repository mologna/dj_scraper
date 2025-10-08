export const sources = ['beatport', 'traxsource'] as const as string[];
export type Source = (typeof sources)[number];
