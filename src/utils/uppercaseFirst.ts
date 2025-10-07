export const uppercaseFirst = (item: string) => {
  return item.at(0)?.toLocaleUpperCase() + item.substring(1);
};
