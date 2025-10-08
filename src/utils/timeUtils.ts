export const getFileDateString = (date: Date) => {
  const dateOptions: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    weekday: 'long',
    timeZoneName: 'short',
    hour: 'numeric',
    minute: 'numeric'
  };
  return date.toLocaleDateString('default', dateOptions);
};
