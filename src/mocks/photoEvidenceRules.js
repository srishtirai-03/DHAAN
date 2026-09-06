// ============================================================
// DHAAN — Photo Evidence Rules (Deterministic Mock)
// ============================================================
//
// PURPOSE: Maps seeded photo IDs → geo-verification and image-quality
// status so the demo is repeatable and explainable — not random noise.
//
// RULE TABLE:
//   photo-01 to photo-03  → geo: verified,  quality: ok         (CLEAN CASE)
//   photo-04, photo-05    → geo: verified,  quality: retake     (POOR IMAGE)
//   photo-06 to photo-08  → geo: mismatch,  quality: ok         (LOCATION MISMATCH)
//
// These map directly to the three seeded scenarios in the spec (§9).
// ============================================================

/**
 * Deterministic geo/quality status for each seeded photo ID.
 * Every key here corresponds to a mock photo that the upload picker can assign.
 */
export const photoRules = {
  'photo-01': { geoStatus: 'verified',  qualityStatus: 'ok' },
  'photo-02': { geoStatus: 'verified',  qualityStatus: 'ok' },
  'photo-03': { geoStatus: 'verified',  qualityStatus: 'ok' },
  'photo-04': { geoStatus: 'verified',  qualityStatus: 'retake_suggested' },
  'photo-05': { geoStatus: 'verified',  qualityStatus: 'retake_suggested' },
  'photo-06': { geoStatus: 'mismatch',  qualityStatus: 'ok' },
  'photo-07': { geoStatus: 'mismatch',  qualityStatus: 'ok' },
  'photo-08': { geoStatus: 'mismatch',  qualityStatus: 'ok' },
};

/** All available photo IDs in upload order */
export const photoIdSequence = [
  'photo-01', 'photo-02', 'photo-03',
  'photo-04', 'photo-05',
  'photo-06', 'photo-07', 'photo-08',
];

/**
 * Look up the deterministic rule for a given photo ID.
 * Falls back to 'verified / ok' for unknown IDs.
 */
export function getRuleForPhoto(photoId) {
  return photoRules[photoId] || { geoStatus: 'verified', qualityStatus: 'ok' };
}

/**
 * Captions keyed by photo ID — field-style descriptive captions.
 */
export const photoCaptions = {
  'photo-01': 'Crop field — wide angle overview',
  'photo-02': 'Crop close-up — leaf detail',
  'photo-03': 'Field boundary — geo-tagged perimeter',
  'photo-04': 'Crop canopy — partial shade (low clarity)',
  'photo-05': 'Field edge — overexposed (bright sun)',
  'photo-06': 'Crop area — alternate field boundary',
  'photo-07': 'Adjacent plot — potential boundary overlap',
  'photo-08': 'Extended field — outside registered perimeter',
};
