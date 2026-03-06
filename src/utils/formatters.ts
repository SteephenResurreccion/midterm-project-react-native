export function formatSalary(
  min?: number,
  max?: number,
  currency?: string
) {
  if (!min && !max) return "Salary not provided";

  const format = (v?: number) =>
    v ? v.toLocaleString("en-US") : undefined;

  const minVal = format(min);
  const maxVal = format(max);

  const prefix = currency ?? "";

  if (minVal && maxVal) return `${prefix} ${minVal} - ${maxVal}`;
  if (minVal) return `${prefix} ${minVal}`;
  if (maxVal) return `${prefix} ${maxVal}`;

  return "Salary not provided";
}

export function safeJoin(list?: string[] | null, sep = ", ") {
  if (!list || list.length === 0) return "N/A";
  return list.join(sep);
}