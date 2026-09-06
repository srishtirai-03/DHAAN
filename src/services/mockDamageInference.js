// ============================================================
// DHAAN — Mock Damage Inference Service
// ============================================================
//
// PURPOSE: Simulates an AI-assisted crop damage assessment.
// This is a DETERMINISTIC MOCK — no real ML model runs here.
//
// INTERFACE:
//   suggestDamage(photoEvidence: PhotoEvidence[]) => DamageAssessment | null
//
// This single-function interface is designed so that swapping in
// a real backend (YOLO/EfficientNet + segmentation pipeline) is
// a one-file change: replace this function body with an API call
// that sends images and returns the same { type, level, confidence,
// rationale } shape.
//
// DEGRADED STATE RULES:
//   - If ANY photo has qualityStatus === 'retake_suggested', return null
//     (the UI renders the degraded "manual assessment required" card)
//   - Otherwise, return a fixed suggestion based on the photo collection
//
// MISMATCH FLAG:
//   - If ANY photo has geoStatus === 'mismatch', the returned object
//     includes hasGeoMismatch: true so the UI can show a warning
// ============================================================

/**
 * Rationale templates keyed by damage type.
 * These are static templated text — not real inference output.
 */
const rationaleTemplates = {
  Flood: 'Waterlogging patterns and partial lodging detected in field images, consistent with recent flood-related water stress. Crop submergence indicators observed.',
  Drought: 'Leaf curling, wilting patterns, and soil cracking observed across field images, consistent with prolonged moisture deficit during the current growth stage.',
  Pest: 'Irregular defoliation patterns and feeding marks detected on crop canopy, consistent with lepidopteran pest infestation at the current growth stage.',
  Disease: 'Discoloration pattern and lesion spread detected across multiple plants, consistent with fungal blight progression during flowering stage.',
  Storm: 'Mechanical damage, stalk breakage, and debris patterns detected, consistent with recent high-wind or hailstorm event in the region.',
  Other: 'Mixed damage indicators observed across field images. Pattern does not strongly match a single primary cause — manual assessment recommended for accurate classification.',
};

/**
 * Deterministic damage suggestion based on photo evidence.
 * Returns null if evidence quality is insufficient for automated assessment.
 *
 * @param {Array<{id: string, geoStatus: string, qualityStatus: string, growthStage?: string}>} photos
 * @returns {{ type: string, level: string, confidence: number, rationale: string, hasGeoMismatch: boolean } | null}
 */
export function suggestDamage(photos) {
  if (!photos || photos.length === 0) return null;

  // DEGRADED STATE: If any photo has poor quality, refuse to suggest
  const hasQualityIssue = photos.some(p => p.qualityStatus === 'retake_suggested');
  if (hasQualityIssue) return null;

  // Check for geo mismatches (warning, not a blocker for suggestion)
  const hasGeoMismatch = photos.some(p => p.geoStatus === 'mismatch');

  // Deterministic suggestion keyed off the first photo's ID
  // This simulates what a real model would return for these field images
  const primaryId = photos[0]?.id || '';

  // Map seeded photo sets to fixed assessments
  if (primaryId === 'photo-01' || primaryId === 'photo-02' || primaryId === 'photo-03') {
    return {
      type: 'Flood',
      level: 'Moderate',
      confidence: 0.82,
      rationale: rationaleTemplates.Flood,
      hasGeoMismatch,
    };
  }

  if (primaryId === 'photo-06' || primaryId === 'photo-07' || primaryId === 'photo-08') {
    return {
      type: 'Drought',
      level: 'Low',
      confidence: 0.67,
      rationale: rationaleTemplates.Drought,
      hasGeoMismatch,
    };
  }

  // Fallback for any other photo combination
  return {
    type: 'Disease',
    level: 'Moderate',
    confidence: 0.58,
    rationale: rationaleTemplates.Disease,
    hasGeoMismatch,
  };
}
