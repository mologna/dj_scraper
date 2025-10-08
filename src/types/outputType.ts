export const outputTypes = ['console', 'file'] as const as string[];
export type OutputType = (typeof outputTypes)[number];
