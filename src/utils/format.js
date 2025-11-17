import { format as formatDate, parseISO } from "date-fns";

export const formatCurrency = (value) => {
  const amount = Number(value) || 0;
  // Use toLocaleString for NGN formatting — rounds to 0 decimals for naira
  return amount.toLocaleString("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  });
};

export const utcToLocal = (isoString, fmt = "PPpp") => {
  if (!isoString) return "";
  try {
    const date =
      typeof isoString === "string" ? parseISO(isoString) : isoString;
    return formatDate(date, fmt);
  } catch (e) {
    return isoString;
  }
};
