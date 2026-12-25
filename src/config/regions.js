/**
 * The three commercial nodes.
 *
 * `id` is the value stored in the database (Store.primaryState, User.assignedState, Order.assignedState) - never change it.
 * `label` is the ONLY name customers may see. `state` (Kano, Abuja, Kaduna) is staff-only information.
 * Commission rates are NOT kept here: they are set by HQ and calculated by the backend.
 */
export const REGIONS = [
  { id: "Ado bayero mall", label: "Ado Bayero Mall", shortCode: "KN", region: "North West", state: "Kano", market: "Ado Bayero Mall", focus: "Premium retail, dining and professional services (Level 1)" },
  { id: "Tafawa balewa refinery", label: "Tafawa Balewa Refinery", shortCode: "ABJ", region: "North Central", state: "Abuja", market: "Tafawa Balewa Refinery", focus: "Heavy processing, logistics hubs and energy (Level 2)" },
  { id: "Sardauna market", label: "Sardauna Market", shortCode: "KD", region: "North West", state: "Kaduna", market: "Sardauna Market", focus: "High-velocity consumer goods, traditional retail and B2B wholesaling" },
];

export const GLOBAL_REGION = "Global";

/** Dropdown options for customer-facing screens: the region name only, never the state. */
export const STATE_OPTIONS = REGIONS.map((region) => ({ value: region.id, label: region.label }));

/** Dropdown options for staff screens (HQ, coordinators, onboarding): name plus the real state. */
export const STAFF_STATE_OPTIONS = REGIONS.map((region) => ({ value: region.id, label: `${region.label} (${region.state})` }));

export const STATE_ENUM = REGIONS.map((region) => region.id);

export function getRegionLabel(id) {
  const region = REGIONS.find((item) => item.id === id);
  return region ? region.label : id;
}

export function getRegionShortCode(id) {
  const region = REGIONS.find((item) => item.id === id);
  return region ? region.shortCode : id;
}

export function describeNode(id) {
  const region = REGIONS.find((item) => item.id === id);
  return region ? `${region.region} › ${region.state} › ${region.label}` : id;
}