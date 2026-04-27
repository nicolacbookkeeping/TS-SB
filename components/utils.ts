export const pad = (n: number) => String(n).padStart(2, "0");
export const fmtTime = (s?: number) => {
  if (!s) return "0h 00m";
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return `${h}h ${pad(m)}m`;
};
export const fmtCurrency = (n: number) => `£${Number(n).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const todayStr = () => new Date().toISOString().split("T")[0];
export const dowName = (d: string) => ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][new Date(d).getDay()];
export const nowISO = () => new Date().toISOString();

export function wdInMonth(y: number, m: number) {
  let c = 0, d = new Date(y, m, 1);
  while (d.getMonth() === m) {
    if (d.getDay() !== 0 && d.getDay() !== 6) c++;
    d.setDate(d.getDate() + 1);
  }
  return c;
}
export function wdElapsed(y: number, m: number) {
  const now = new Date();
  let c = 0, d = new Date(y, m, 1);
  while (d <= now && d.getMonth() === m) {
    if (d.getDay() !== 0 && d.getDay() !== 6) c++;
    d.setDate(d.getDate() + 1);
  }
  return c;
}
