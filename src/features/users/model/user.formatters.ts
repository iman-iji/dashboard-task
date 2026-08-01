const persianNumberFormatter = new Intl.NumberFormat("fa-IR");
const persianDateFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "long",
  day: "numeric",
});
const persianDateTimeFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export const formatNumber = (value: number) => persianNumberFormatter.format(value);

export const formatDate = (isoDate: string) => persianDateFormatter.format(new Date(isoDate));

export const formatDateTime = (isoDate: string) =>
  persianDateTimeFormatter.format(new Date(isoDate));

export const formatRowNumber = (page: number, pageSize: number, rowIndex: number) =>
  formatNumber(page * pageSize + rowIndex + 1);

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
