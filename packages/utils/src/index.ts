export const currentYear = (): number => new Date().getFullYear();

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);
