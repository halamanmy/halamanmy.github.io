// Stall hours, shared by the hero status sign and the hours table.
export const DAYS = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
export const OPEN_DAYS = [0, 1, 3, 4, 6]; // Sun, Mon, Wed, Thu, Sat
export const OPEN_MIN = 11 * 60 + 30;
export const CLOSE_MIN = 17 * 60;

/** Day of week (0 = Ahad) and minutes past midnight in Malaysia time. */
export function myTime(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kuala_Lumpur",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** { open, text } for a given Malaysia day and minute. */
export function status(day, min) {
  const isOpenDay = OPEN_DAYS.includes(day);
  if (isOpenDay && min >= OPEN_MIN && min < CLOSE_MIN) {
    return { open: true, text: "Buka sekarang · tutup 5.00 ptg" };
  }
  if (isOpenDay && min < OPEN_MIN) {
    return { open: false, text: "Tutup · buka hari ini, 11.30 pg" };
  }
  for (let k = 1; k <= 7; k++) {
    const d = (day + k) % 7;
    if (OPEN_DAYS.includes(d)) {
      return { open: false, text: `Tutup · buka ${k === 1 ? "esok" : DAYS[d]}, 11.30 pg` };
    }
  }
}
