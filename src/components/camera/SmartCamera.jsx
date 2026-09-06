// ============================================================
// DHAAN — SmartCamera: Shared live camera with AI guidance
// ============================================================
// Reusable camera component used by:
//   - FieldVerification.jsx (field agent verification)
//   - CropTimeline.jsx (farmer photo upload)
//
// Props:
//   onCapture(imageUrl) — called with blob URL after snapshot
//   onClose()           — called when user dismisses camera
//   showGuide           — enable AI positioning guidance (default: true)
//   voiceEnabled        — read instructions aloud (default: false)
//   lang                — 'en' | 'hi' (default: 'en')
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';
import { Camera, XCircle, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { startGuidance, TOTAL_STEPS } from '../../services/cameraGuide';

// ── Voice helper ────────────────────────────────────────────
function speak(text, lang = 'en') {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
  u.rate = 0.95;
  u.pitch = 1;
  window.speechSynthesis.speak(u);
}

function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

export default function SmartCamera({
  onCapture,
  onClose,
  showGuide = true,
  voiceEnabled: initialVoice = false,
  lang: initialLang = 'en',
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const stopGuideRef = useRef(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [voiceOn, setVoiceOn] = useState(initialVoice);
  const [lang, setLang] = useState(initialLang);

  // AI Guide state
  const [guideActive, setGuideActive] = useState(showGuide);
  const [guideStep, setGuideStep] = useState(-1);
  const [guideText, setGuideText] = useState('');
  const [guideTextHi, setGuideTextHi] = useState('');
  const [canCapture, setCanCapture] = useState(!showGuide);
  const [guideProgress, setGuideProgress] = useState(0);

  // ── Start camera ──────────────────────────────────────────
  useEffect(() => {
    let mounted = true;
    async function start() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (!mounted) { stream.getTracks().forEach(t => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play();
            setCameraReady(true);
          };
        }
      } catch {
        if (mounted) setCameraError(true);
      }
    }
    start();
    return () => {
      mounted = false;
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  // ── Start AI guidance when camera is ready ────────────────
  useEffect(() => {
    if (!cameraReady || !guideActive) return;

    const stop = startGuidance((data) => {
      setGuideStep(data.step);
      setGuideText(data.instruction);
      setGuideTextHi(data.instructionHi);
      setGuideProgress(data.progress);
      setCanCapture(data.canCapture);
    });

    stopGuideRef.current = stop;
    return () => stop();
  }, [cameraReady, guideActive]);

  // ── Voice readout on step change ──────────────────────────
  useEffect(() => {
    if (voiceOn && guideStep >= 0 && guideActive) {
      const text = lang === 'hi' ? guideTextHi : guideText;
      if (text) speak(text, lang);
    }
    return () => stopSpeaking();
  }, [guideStep, voiceOn, lang, guideActive, guideText, guideTextHi]);

  // ── Skip guidance ─────────────────────────────────────────
  const skipGuide = useCallback(() => {
    if (stopGuideRef.current) stopGuideRef.current();
    setGuideActive(false);
    setCanCapture(true);
    setGuideText('');
    stopSpeaking();
  }, []);

  // ── Capture snapshot ──────────────────────────────────────
  const handleSnapshot = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !canCapture) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    canvas.toBlob(blob => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        handleClose();
        onCapture(url);
      }
    }, 'image/jpeg', 0.85);
  }, [canCapture, onCapture]);

  // ── Close camera ──────────────────────────────────────────
  const handleClose = useCallback(() => {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    if (stopGuideRef.current) stopGuideRef.current();
    stopSpeaking();
    onClose();
  }, [onClose]);

  // ── Fallback for no camera access ─────────────────────────
  if (cameraError) {
    return (
      <div className="sc-overlay">
        <div className="sc-fallback">
          <Camera size={48} strokeWidth={1.2} style={{ opacity: 0.4, marginBottom: 12 }} />
          <p>Camera access unavailable on this device.</p>
          <p style={{ fontSize: '0.78rem', color: '#999' }}>Use the file picker instead:</p>
          <label className="fv-btn fv-btn--primary sc-fallback-label">
            <Camera size={20} />
            <span>Take Photo</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) { onCapture(URL.createObjectURL(file)); onClose(); }
              }}
            />
          </label>
          <button className="fv-btn fv-btn--secondary" onClick={handleClose} style={{ marginTop: 8 }}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  const displayText = lang === 'hi' ? guideTextHi : guideText;

  return (
    <div className="sc-overlay">
      <div className="sc-viewfinder">
        {/* Video feed */}
        <video ref={videoRef} autoPlay playsInline muted className="sc-video" />
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {/* Loading state */}
        {!cameraReady && (
          <div className="sc-loading">
            <div className="sc-spinner" />
            <p>Starting camera…</p>
          </div>
        )}

        {/* AI Guide Overlay */}
        {guideActive && cameraReady && guideStep >= 0 && (
          <div className="sc-guide-overlay">
            <div className="sc-guide-banner">
              <p className="sc-guide-text">{displayText}</p>
              <div className="sc-guide-dots">
                {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                  <span
                    key={i}
                    className={`sc-guide-dot ${i <= guideStep ? 'sc-guide-dot--active' : ''} ${i === guideStep ? 'sc-guide-dot--current' : ''}`}
                  />
                ))}
              </div>
            </div>
            <button className="sc-skip-btn" onClick={skipGuide}>
              <SkipForward size={14} />
              <span>Skip guidance</span>
            </button>
          </div>
        )}

        {/* Framing guide */}
        <div className="sc-frame-guide">
          <div className={`sc-crosshair ${canCapture ? 'sc-crosshair--ready' : ''}`} />
        </div>

        {/* Controls bar */}
        <div className="sc-controls">
          <button className="sc-close-btn" onClick={handleClose} aria-label="Close camera">
            <XCircle size={28} />
          </button>

          <button
            className={`sc-shutter ${canCapture ? 'sc-shutter--ready' : ''}`}
            onClick={handleSnapshot}
            disabled={!canCapture || !cameraReady}
            aria-label="Capture photo"
          >
            <div className="sc-shutter-ring" />
          </button>

          <button
            className="sc-voice-btn"
            onClick={() => {
              if (voiceOn) { stopSpeaking(); setVoiceOn(false); }
              else { setVoiceOn(true); }
            }}
            aria-label={voiceOn ? 'Mute voice' : 'Enable voice'}
          >
            {voiceOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
