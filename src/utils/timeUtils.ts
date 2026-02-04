const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  weekday: 'long',
  timeZoneName: 'short',
  hour: 'numeric',
  minute: 'numeric'
};

export const getFileDateString = (date: Date): string =>
  date.toLocaleDateString('default', DATE_FORMAT);
