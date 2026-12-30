const month = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatMonth = (value: string | null): string => (value ? month.format(new Date(`${value}-01`)) : 'Present');
