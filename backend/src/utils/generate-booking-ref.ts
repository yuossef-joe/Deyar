/**
 * Generates a booking reference in the format: DYR-YYYYMMDD-XXXX
 * Example: DYR-20260323-K7M2
 */
export function generateBookingRef(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const dateStr = `${year}${month}${day}`;

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const random = Array.from({ length: 4 }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length)),
  ).join("");

  return `DYR-${dateStr}-${random}`;
}
