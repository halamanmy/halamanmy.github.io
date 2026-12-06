// Run: node src/components/PIC_LP/hours.check.mjs
import assert from "node:assert/strict";
import { status, myTime } from "./hours.js";

assert.equal(status(0, 12 * 60).open, true); // Ahad noon
assert.equal(status(0, 17 * 60).open, false); // closes at 5.00
assert.match(status(1, 10 * 60).text, /hari ini/); // Isnin before opening
assert.match(status(1, 18 * 60).text, /Rabu/); // Isnin evening -> Selasa closed -> Rabu
assert.match(status(2, 12 * 60).text, /esok/); // Selasa -> Rabu is tomorrow
assert.match(status(5, 12 * 60).text, /esok/); // Jumaat -> Sabtu
assert.match(status(4, 18 * 60).text, /Sabtu/); // Khamis evening -> Jumaat closed -> Sabtu
// 2026-12-08 04:00Z = Selasa 12.00 in Kuala Lumpur
assert.deepEqual(myTime(new Date("2026-12-08T04:00:00Z")), { day: 2, min: 720 });
console.log("hours ok");
