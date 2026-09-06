// ============================================================
// DHAAN — AI Camera Guidance Service (Deterministic Mock)
// ============================================================
//
// Simulates an AI-powered camera positioning assistant that
// guides the user through optimal framing for crop photos.
//
// INTERFACE:
//   startGuidance(callback, lang?) => stopFn
//
// The callback fires every ~3s with:
//   { step, total, instruction, instructionHi, progress, canCapture }
//
// This is NOT a real computer-vision model. It's a timed
// instruction sequence. Replacing with a real model = swapping
// the timing logic with inference results from a frame analyzer.
// ============================================================

const GUIDANCE_STEPS = [
  {
    instruction: 'Hold your device steady… analyzing field of view',
    instructionHi: 'अपना डिवाइस स्थिर रखें… दृश्य क्षेत्र का विश्लेषण हो रहा है',
    canCapture: false,
  },
  {
    instruction: 'Move back slightly — capture the full crop area in frame',
    instructionHi: 'थोड़ा पीछे जाएं — पूरे फसल क्षेत्र को फ्रेम में लाएं',
    canCapture: false,
  },
  {
    instruction: 'Good — now tilt down to include the base of the plants',
    instructionHi: 'अच्छा — अब नीचे झुकाएं ताकि पौधों का आधार दिखे',
    canCapture: false,
  },
  {
    instruction: 'Almost there — ensure good lighting on the crop canopy',
    instructionHi: 'लगभग हो गया — फसल की छत्रछाया पर अच्छी रोशनी सुनिश्चित करें',
    canCapture: false,
  },
  {
    instruction: '✓ Perfect framing — hold steady and capture now',
    instructionHi: '✓ एकदम सही फ्रेमिंग — स्थिर रखें और अब कैप्चर करें',
    canCapture: true,
  },
];

const STEP_DURATION_MS = 3000;

/**
 * Start the AI camera guidance sequence.
 *
 * @param {function} callback - Called with { step, total, instruction, instructionHi, progress, canCapture }
 * @param {object} [options]
 * @param {string} [options.lang='en'] - Language for voice readout
 * @returns {function} stop - Call to cancel the guidance
 */
export function startGuidance(callback, options = {}) {
  let currentStep = 0;
  let timer = null;
  let stopped = false;

  function emitStep() {
    if (stopped || currentStep >= GUIDANCE_STEPS.length) return;

    const step = GUIDANCE_STEPS[currentStep];
    callback({
      step: currentStep,
      total: GUIDANCE_STEPS.length,
      instruction: step.instruction,
      instructionHi: step.instructionHi,
      progress: (currentStep + 1) / GUIDANCE_STEPS.length,
      canCapture: step.canCapture,
    });

    currentStep++;

    if (currentStep < GUIDANCE_STEPS.length) {
      timer = setTimeout(emitStep, STEP_DURATION_MS);
    }
  }

  // Start immediately
  emitStep();

  // Return stop function
  return function stop() {
    stopped = true;
    if (timer) clearTimeout(timer);
  };
}

/**
 * Get all guidance steps for display (e.g., progress dots).
 */
export function getGuidanceSteps() {
  return GUIDANCE_STEPS.map((s, i) => ({
    step: i,
    instruction: s.instruction,
    instructionHi: s.instructionHi,
    canCapture: s.canCapture,
  }));
}

export const TOTAL_STEPS = GUIDANCE_STEPS.length;
