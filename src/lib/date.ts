export const toDateKey = (date = new Date()) => date.toISOString().slice(0, 10);

export const startOfDay = (dateKey: string) => `${dateKey}T00:00:00.000`;

export const endOfDay = (dateKey: string) => `${dateKey}T23:59:59.999`;

export const formatMealTime = (iso: string) =>
  new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(iso));

export const weekdayLabel = (dateKey: string) =>
  new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(new Date(`${dateKey}T12:00:00`));

export const readableDate = (dateKey: string) =>
  new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${dateKey}T12:00:00`));

export const shiftDateKey = (dateKey: string, days: number) => {
  const date = new Date(`${dateKey}T12:00:00`);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
};

export const recentDateKeys = (count: number) => {
  const keys: string[] = [];
  const date = new Date();
  for (let index = count - 1; index >= 0; index -= 1) {
    const copy = new Date(date);
    copy.setDate(date.getDate() - index);
    keys.push(toDateKey(copy));
  }
  return keys;
};
