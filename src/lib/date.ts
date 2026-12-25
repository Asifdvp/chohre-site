const MONTHS = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr",
];

const pad = (value: number) => String(value).padStart(2, "0");

/** "2026-02-05...", "05.02.2026" və "5 fevral, 2026" → "2026-02-05". */
export function toIsoDate(raw: string): string | undefined {
  const iso = raw.match(/^(\d{4}-\d{2}-\d{2})/);
  if (iso) return iso[1];

  const dotted = raw.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})/);
  if (dotted) return `${dotted[3]}-${pad(+dotted[2])}-${pad(+dotted[1])}`;

  const text = raw.match(/^(\d{1,2})\s+(\p{L}+),?\s+(\d{4})/u);
  if (text) {
    const name = text[2].toLocaleLowerCase("az").replace(/ı/g, "i");
    const month = MONTHS.indexOf(name);
    if (month >= 0) return `${text[3]}-${pad(month + 1)}-${pad(+text[1])}`;
  }
  return undefined;
}

/** Tarixi istifadəçiyə "5 fevral, 2026" şəklində göstərir. */
export function formatDate(raw: string): string {
  const iso = toIsoDate(raw);
  if (!iso) return raw;
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1] ?? month}, ${year}`;
}
