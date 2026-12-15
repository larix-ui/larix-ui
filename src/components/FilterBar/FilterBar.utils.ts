export const getToggledValues = (values: string[], value: string): string[] => (
  values.includes(value) ? values.filter((v) => v !== value) : [...values, value]
);
