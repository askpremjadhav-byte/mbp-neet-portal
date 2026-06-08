export type StateCsvMeta = {
  kind: string;
  stateKey: string;
  label: string;
  stateLabel: string;
  fileName: string;
  fileSize: number;
  rows: number;
  columns: number;
  uploadedAt: string;
};

export const stateCsvOptions = [
  "All India UG - Medical & Dental",
  "Open Seats (Private Institute seats available for all candidates)",
  "Andaman & Nicobar Islands - UG Medical",
  "Andhra Pradesh Government Quota - UG Medical",
  "Andhra Pradesh Management Quota - UG Medical",
  "Arunachal Pradesh - UG Medical",
  "Assam - UG Medical",
  "Bihar - UG Medical",
  "Chandigarh - UG Medical",
  "Chhattisgarh - UG Medical",
  "Dadra and Nagar Haveli - UG Medical",
  "Delhi - UG Medical",
  "Goa - UG Medical",
  "Gujarat - UG Medical",
  "Haryana - UG Medical",
  "Himachal Pradesh - UG Medical",
  "Jammu and Kashmir - UG Medical",
  "Jharkhand - UG Medical",
  "Karnataka - UG Medical",
  "Kerala - UG Medical",
  "Madhya Pradesh - UG Medical",
  "Maharashtra - UG Medical",
  "Manipur - UG Medical",
  "Meghalaya - UG Medical",
  "NEIGRIHMS - UG Medical",
  "Odisha - UG Medical",
  "Pondicherry - UG Medical",
  "Punjab - UG Medical",
  "Rajasthan - UG Medical",
  "Tamil Nadu Government Quota - UG Medical",
  "Tamil Nadu Management Quota - UG Medical",
  "Telangana Government Quota - UG Medical",
  "Telangana Management Quota - UG Medical",
  "Tripura - UG Medical",
  "Uttarakhand - UG Medical",
  "Uttar Pradesh - UG Medical",
  "West Bengal - UG Medical",
];

export function stateCsvKey(label: string) {
  return label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getStateCsvLabel(key: string | null) {
  return stateCsvOptions.find((option) => stateCsvKey(option) === key);
}
