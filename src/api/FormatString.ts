export const FormatString = (
  str: string,
  ...val: (string | number)[]
): string => {
  for (let index = 0; index < val.length; index++) {
    str = str.replace(`{${index}}`, String(val[index]));
  }
  return str;
};
