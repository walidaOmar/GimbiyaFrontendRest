import assert from "node:assert/strict";
import { REGIONS, STATE_OPTIONS, STAFF_STATE_OPTIONS } from "./regions.js";

// Customers see region names only: no state name appears in any customer option label.
for (const option of STATE_OPTIONS) {
  for (const region of REGIONS) assert.ok(!option.label.includes(region.state), `${option.label} leaks ${region.state}`);
}
// Staff screens still show the real state next to the name.
for (const region of REGIONS) {
  const staff = STAFF_STATE_OPTIONS.find((o) => o.value === region.id);
  assert.ok(staff.label.includes(region.state) && staff.label.includes(region.label));
}
// Stored ids and rates: ids unchanged, no commission rate kept in the frontend.
assert.deepEqual(REGIONS.map((r) => r.id), ["Ado bayero mall", "Tafawa balewa refinery", "Sardauna market"]);
assert.ok(REGIONS.every((r) => Object.keys(r).every((key) => !key.endsWith("Pct"))));
console.log("region config tests passed");
