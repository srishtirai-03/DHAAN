// ============================================================
// DHAAN — Geo-Tagged Field Evidence + AI-Assisted Damage Assessment
// ============================================================
//
// DATA MODEL (for downstream consumers like VerificationResult):
//
// PhotoEvidence {
//   id: string,              — deterministic mock ID e.g. 'photo-01'
//   ticketId: string,
//   url: string,             — object URL from camera capture or placeholder
//   growthStage: 'Sowing'|'Vegetative'|'Flowering'|'Maturity'|'Harvest',
//   capturedAt: ISODateString,
//   gps: { lat: number, lng: number },
//   geoStatus: 'verified' | 'mismatch',
//   qualityStatus: 'ok' | 'retake_suggested'
// }
//
// DamageAssessment {
//   ticketId: string,
//   source: 'ai_suggested' | 'manual' | 'ai_confirmed',
//   damageType: 'Flood'|'Drought'|'Pest'|'Disease'|'Storm'|'Other',
//   damageLevel: 'No Damage'|'Low'|'Moderate'|'Severe',
//   aiConfidence: number | null,
//   remarks: string,
//   submittedAt: ISODateString
// }
//
// Both attach to a Ticket via ticketId.
// Consumed by VerificationResult.jsx (admin resolved tickets view).
// ============================================================

import { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, User, MapPin, Sprout, Camera, Send,
  CheckCircle2, AlertTriangle, XCircle, Eye, Info,
  Volume2, VolumeX, ChevronRight, Clock, Leaf,
  ShieldCheck, ShieldAlert, ImageOff, Sparkles, MessageSquare,
  Video, VideoOff,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { getRuleForPhoto, photoCaptions, photoIdSequence } from "../../mocks/photoEvidenceRules";
import { suggestDamage } from "../../services/mockDamageInference";

// ── Mock GPS coordinates for farmers ────────────────────────────
const mockGPS = {
  "FMR-001": { lat: 25.3176, lng: 82.9739 },
  "FMR-002": { lat: 25.6093, lng: 85.1376 },
  "FMR-003": { lat: 26.8467, lng: 80.9462 },
  "FMR-004": { lat: 26.9124, lng: 75.7873 },
  "FMR-005": { lat: 23.2599, lng: 77.4126 },
  "FMR-006": { lat: 23.0225, lng: 72.5714 },
  "FMR-007": { lat: 17.3850, lng: 78.4867 },
  "FMR-008": { lat: 24.5854, lng: 73.7125 },
  "FMR-009": { lat: 26.9124, lng: 81.1784 },
  "FMR-010": { lat: 10.7870, lng: 79.1378 },
};

// ── Growth stages ───────────────────────────────────────────────
const GROWTH_STAGES = ['Sowing', 'Vegetative', 'Flowering', 'Maturity', 'Harvest'];
const DAMAGE_TYPES = ['Flood', 'Drought', 'Pest', 'Disease', 'Storm', 'Other'];
const DAMAGE_LEVELS = ['No Damage', 'Low', 'Moderate', 'Severe'];
const REMARKS_MAX = 500;

// ── Season helper ───────────────────────────────────────────────
function getSeason(cropSeason) {
  if (!cropSeason) return 'Kharif';
  const lower = cropSeason.toLowerCase();
  if (lower.includes('rabi')) return 'Rabi';
  if (lower.includes('zaid')) return 'Zaid';
  return 'Kharif';
}

// ── Voice Assistant Instructions ────────────────────────────────
const assistantSteps = [
  {
    id: 'start',
    title: 'Welcome to Field Verification',
    text: 'You are about to verify a discrepancy ticket. Review the farmer and field information at the top, then proceed to capture geo-tagged photos.',
    textHi: 'आप एक विसंगति टिकट की जाँच करने वाले हैं। ऊपर किसान और खेत की जानकारी देखें, फिर जियो-टैग की गई फ़ोटो खींचें।',
  },
  {
    id: 'growth',
    title: 'Select Growth Stage',
    text: 'Select the current growth stage of the crop before capturing photos. This helps the AI assistant provide better damage assessment.',
    textHi: 'फ़ोटो लेने से पहले फसल की वर्तमान विकास अवस्था चुनें। इससे AI सहायक को बेहतर क्षति आकलन में मदद मिलती है।',
  },
  {
    id: 'capture',
    title: 'Capture Field Photos',
    text: 'Use the camera button to take photos directly from your device camera. The system will automatically geo-tag each photo and check image quality.',
    textHi: 'अपने डिवाइस कैमरे से सीधे फ़ोटो लेने के लिए कैमरा बटन का उपयोग करें। सिस्टम स्वचालित रूप से प्रत्येक फ़ोटो को जियो-टैग करेगा और छवि गुणवत्ता जाँचेगा।',
  },
  {
    id: 'ai',
    title: 'Review AI Suggestion',
    text: 'The AI assistant will provide a damage suggestion based on your photos. You can accept it or assess the damage manually. The AI suggestion is unverified — your judgment is the final decision.',
    textHi: 'AI सहायक आपकी फ़ोटो के आधार पर क्षति का सुझाव देगा। आप इसे स्वीकार कर सकते हैं या मैन्युअल रूप से आकलन कर सकते हैं। AI सुझाव असत्यापित है — आपका निर्णय ही अंतिम है।',
  },
  {
    id: 'form',
    title: 'Complete Damage Assessment',
    text: 'Select damage type and level, then add your remarks. Check the readiness list before submitting. If there is a location flag, acknowledge it before you can submit.',
    textHi: 'क्षति प्रकार और स्तर चुनें, फिर अपनी टिप्पणी जोड़ें। सबमिट करने से पहले रेडीनेस सूची जाँचें। यदि स्थान चेतावनी है, तो सबमिट से पहले इसे स्वीकार करें।',
  },
];

// ── Voice synthesis helper ──────────────────────────────────────
function speak(text, lang = 'en') {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
  utterance.rate = 0.95;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// ── Format date ─────────────────────────────────────────────────
function formatDateTime(date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(date);
}

// =================================================================
// LIVE CAMERA VIEWFINDER COMPONENT
// Uses getUserMedia for a real-time camera feed. On capture, takes a
// snapshot from the video stream. Falls back to <input capture> on
// mobile where getUserMedia may be restricted.
// =================================================================
function CameraCapture({ onCapture, onClose }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function startCamera() {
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
    startCamera();
    return () => {
      mounted = false;
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  const handleSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    canvas.toBlob(blob => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        onCapture(url);
      }
    }, 'image/jpeg', 0.85);
  };

  const handleClose = () => {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    onClose();
  };

  // Fallback for browsers without getUserMedia — use file input with capture
  if (cameraError) {
    return (
      <div className="fv-camera-fallback">
        <p>Camera access unavailable. Use file capture instead:</p>
        <label className="fv-btn fv-btn--primary fv-camera-fallback-label">
          <Camera size={20} />
          <span>Take Photo</span>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onCapture(URL.createObjectURL(file));
            }}
          />
        </label>
        <button className="fv-btn fv-btn--secondary" onClick={handleClose}>Cancel</button>
      </div>
    );
  }

  return (
    <div className="fv-camera-overlay">
      <div className="fv-camera-viewfinder">
        <video ref={videoRef} autoPlay playsInline muted className="fv-camera-video" />
        <canvas ref={canvasRef} style={{ display: 'none' }} />
        {!cameraReady && (
          <div className="fv-camera-loading">
            <div className="fv-spinner" />
            <p>Starting camera…</p>
          </div>
        )}
        <div className="fv-camera-controls">
          <button className="fv-camera-close-btn" onClick={handleClose} aria-label="Close camera">
            <XCircle size={28} />
          </button>
          <button
            className="fv-camera-shutter"
            onClick={handleSnapshot}
            disabled={!cameraReady}
            aria-label="Capture photo"
          >
            <div className="fv-shutter-ring" />
          </button>
          <div style={{ width: 44 }} /> {/* Spacer for centering */}
        </div>
        <div className="fv-camera-guide">
          <div className="fv-camera-crosshair" />
        </div>
      </div>
    </div>
  );
}


// =================================================================
// MAIN COMPONENT
// =================================================================
export default function FieldVerification() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { tickets, farmers, startVerification, submitVerification } = useApp();

  const ticket = tickets.find((t) => t.ticketId === ticketId);
  const farmer = ticket ? farmers.find((f) => f.farmerId === ticket.farmerId) : null;
  const gps = farmer ? mockGPS[farmer.farmerId] || { lat: 25.0, lng: 80.0 } : { lat: 25.0, lng: 80.0 };
  const cropName = farmer?.currentCrop || "Rice";
  const season = getSeason(farmer?.cropSeason);

  // ── State ───────────────────────────────────────────────────
  const [photos, setPhotos] = useState([]);
  const [growthStage, setGrowthStage] = useState('');
  const [photoCounter, setPhotoCounter] = useState(0);
  const [showCamera, setShowCamera] = useState(false);
  const [damageType, setDamageType] = useState('');
  const [damageLevel, setDamageLevel] = useState('');
  const [remarks, setRemarks] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState(undefined);
  const [aiDismissed, setAiDismissed] = useState(false);
  const [assessmentSource, setAssessmentSource] = useState('');
  const [mismatchAcknowledged, setMismatchAcknowledged] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Voice assistant state
  const [assistantStep, setAssistantStep] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [assistantLang, setAssistantLang] = useState('en');
  const [assistantOpen, setAssistantOpen] = useState(true);

  // ── Start verification on mount ─────────────────────────────
  useEffect(() => {
    if (ticket && ticket.status === "Assigned") {
      startVerification(ticketId);
    }
  }, [ticket, ticketId, startVerification]);

  // ── Update AI suggestion when photos change ─────────────────
  useEffect(() => {
    if (photos.length > 0 && growthStage) {
      const result = suggestDamage(photos);
      setAiSuggestion(result);
      setAiDismissed(false);
    } else {
      setAiSuggestion(undefined);
    }
  }, [photos, growthStage]);

  // ── Auto-advance assistant step ─────────────────────────────
  useEffect(() => {
    if (growthStage && assistantStep < 2) setAssistantStep(2);
    if (photos.length > 0 && assistantStep < 3) setAssistantStep(3);
    if ((damageType || damageLevel) && assistantStep < 4) setAssistantStep(4);
  }, [growthStage, photos.length, damageType, damageLevel, assistantStep]);

  // ── Voice: read current step aloud ──────────────────────────
  const readCurrentStep = useCallback(() => {
    const step = assistantSteps[assistantStep];
    if (!step) return;
    const text = assistantLang === 'hi' ? step.textHi : step.text;
    speak(text, assistantLang);
  }, [assistantStep, assistantLang]);

  useEffect(() => {
    if (voiceEnabled) readCurrentStep();
    return () => stopSpeaking();
  }, [assistantStep, voiceEnabled, readCurrentStep]);

  // ── Camera capture handler ──────────────────────────────────
  const handleCameraCapture = useCallback((imageUrl) => {
    const idx = photoCounter;
    // Use deterministic rules keyed off photo sequence for demo repeatability
    const mockId = photoIdSequence[idx % photoIdSequence.length];
    const rule = getRuleForPhoto(mockId);
    const caption = photoCaptions[mockId] || `Field photo ${idx + 1}`;
    const jitter = (Math.random() - 0.5) * 0.002;

    const newPhoto = {
      id: mockId,
      ticketId,
      url: imageUrl,
      growthStage: growthStage || 'Vegetative',
      capturedAt: new Date().toISOString(),
      gps: { lat: gps.lat + jitter, lng: gps.lng + jitter },
      geoStatus: rule.geoStatus,
      qualityStatus: rule.qualityStatus,
      caption,
    };

    setPhotos(prev => [...prev, newPhoto]);
    setPhotoCounter(prev => prev + 1);
    setShowCamera(false);
  }, [photoCounter, ticketId, growthStage, gps]);

  const handleUseSuggestion = () => {
    if (!aiSuggestion) return;
    setDamageType(aiSuggestion.type);
    setDamageLevel(aiSuggestion.level);
    setAssessmentSource('ai_confirmed');
    setAiDismissed(true);
  };

  const handleManualAssess = () => {
    setAssessmentSource('manual');
    setAiDismissed(true);
  };

  // ── Derived state ───────────────────────────────────────────
  const hasPhotos = photos.length > 0;
  const hasQualityIssue = photos.some(p => p.qualityStatus === 'retake_suggested');
  const hasGeoMismatch = photos.some(p => p.geoStatus === 'mismatch');
  const geoFlaggedCount = photos.filter(p => p.geoStatus === 'mismatch').length;
  const allGeoVerified = hasPhotos && !hasGeoMismatch;

  const readinessChecks = [
    { label: '≥1 photo captured', ok: hasPhotos },
    {
      label: allGeoVerified ? 'All photos geo-verified' : `${geoFlaggedCount} flagged for review`,
      ok: allGeoVerified,
      warn: hasGeoMismatch,
    },
    { label: 'Damage type & level selected', ok: !!(damageType && damageLevel) },
    { label: 'Remarks provided', ok: remarks.trim().length > 0 },
  ];

  const canSubmit =
    hasPhotos &&
    damageType &&
    damageLevel &&
    remarks.trim().length > 0 &&
    (!hasGeoMismatch || mismatchAcknowledged);

  // ── Submit ──────────────────────────────────────────────────
  const handleSubmit = () => {
    if (!canSubmit) return;

    const verification = {
      agentId: ticket.assignedAgentId,
      farmerId: ticket.farmerId,
      gps,
      photos: photos.map(p => ({
        id: p.id,
        url: p.url,
        image: p.url,
        caption: p.caption,
        dateTime: formatDateTime(new Date(p.capturedAt)),
        gpsLocation: `${p.gps.lat.toFixed(4)}°N, ${p.gps.lng.toFixed(4)}°E`,
        growthStage: p.growthStage,
        geoStatus: p.geoStatus,
        qualityStatus: p.qualityStatus,
      })),
      damageType,
      damageLevel,
      remarks,
      source: assessmentSource || 'manual',
      aiConfidence: assessmentSource === 'ai_confirmed' && aiSuggestion ? aiSuggestion.confidence : null,
      verificationDate: new Date().toISOString().split("T")[0],
    };

    submitVerification(ticketId, verification);
    setSubmittedData(verification);
    setSubmitted(true);
    stopSpeaking();
  };

  // ── Early returns ───────────────────────────────────────────
  if (!ticket || ticket.status === "New") {
    return (
      <div className="empty-state">
        <h3>Verification not available</h3>
        <p>This ticket has not been assigned to a field agent yet.</p>
        <button className="btn btn-primary mt-md" onClick={() => navigate("/admin/verification")}>
          Back to Verification
        </button>
      </div>
    );
  }

  if (ticket.status === "Resolved" && !submitted) {
    navigate(`/admin/verification/${ticketId}/result`, { replace: true });
    return null;
  }

  // ── Post-Submit Confirmation ────────────────────────────────
  if (submitted && submittedData) {
    return (
      <div className="fv-page">
        <div className="fv-success-banner">
          <CheckCircle2 size={28} />
          <div>
            <h3>Verification Submitted</h3>
            <p>Ticket {ticketId} has been resolved. Your field assessment is now on record.</p>
          </div>
        </div>

        <div className="fv-card fv-recap">
          <h4 className="fv-section-title"><Eye size={18} /> Verification Summary</h4>
          <div className="fv-recap-grid">
            <div className="fv-recap-item">
              <span className="fv-recap-label">Damage Type</span>
              <span className="fv-recap-value">{submittedData.damageType}</span>
            </div>
            <div className="fv-recap-item">
              <span className="fv-recap-label">Damage Level</span>
              <span className="fv-recap-value">{submittedData.damageLevel}</span>
            </div>
            <div className="fv-recap-item">
              <span className="fv-recap-label">Photos</span>
              <span className="fv-recap-value">{submittedData.photos.length} captured</span>
            </div>
            <div className="fv-recap-item">
              <span className="fv-recap-label">Geo Status</span>
              <span className="fv-recap-value">
                {hasGeoMismatch ? `${geoFlaggedCount} flagged (acknowledged)` : 'All verified'}
              </span>
            </div>
            <div className="fv-recap-item">
              <span className="fv-recap-label">Assessment</span>
              <span className="fv-recap-value">
                {submittedData.source === 'ai_confirmed' ? 'AI-Assisted (Agent Confirmed)' : 'Manual Assessment'}
              </span>
            </div>
            <div className="fv-recap-item">
              <span className="fv-recap-label">Submitted</span>
              <span className="fv-recap-value">{formatDateTime(new Date())}</span>
            </div>
          </div>
          <div className="fv-recap-remarks">
            <span className="fv-recap-label">Agent Remarks</span>
            <p>{submittedData.remarks}</p>
          </div>
        </div>

        <div className="fv-note">
          <Info size={16} />
          <span>This verification was completed through manual field inspection. The outcome is a human decision based on on-site evidence. DHAAN does not automatically approve or reject any insurance claim.</span>
        </div>

        <button className="fv-btn fv-btn--primary" style={{ marginTop: 16 }} onClick={() => navigate("/admin/verification")}>
          <ArrowLeft size={18} />
          <span>Back to My Tickets</span>
        </button>
      </div>
    );
  }

  // ── Active assistant step ───────────────────────────────────
  const currentAssistantStep = assistantSteps[assistantStep] || assistantSteps[0];

  return (
    <div className="fv-page">
      {/* Camera overlay */}
      {showCamera && (
        <CameraCapture
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}

      {/* ── Back Nav ──────────────────────────────────── */}
      <button className="back-link" onClick={() => navigate("/admin/verification")}>
        <ArrowLeft size={16} /> Back to Verification
      </button>

      <div className="fv-page-header">
        <h2>Field Verification — {ticket.ticketId}</h2>
        <p>Manual field verification for {ticket.issueType} • <span className="fv-season-tag">{season} Season</span></p>
      </div>

      {/* ── Voice/Text Field Assistant ────────────────── */}
      <div className={`fv-assistant ${assistantOpen ? 'fv-assistant--open' : 'fv-assistant--collapsed'}`}>
        <div className="fv-assistant-header" onClick={() => setAssistantOpen(prev => !prev)}>
          <div className="fv-assistant-header-left">
            <MessageSquare size={18} />
            <span className="fv-assistant-title">Field Assistant</span>
            <span className="fv-assistant-step-badge">Step {assistantStep + 1}/{assistantSteps.length}</span>
          </div>
          <div className="fv-assistant-header-right">
            <button
              className="fv-assistant-lang-btn"
              onClick={(e) => { e.stopPropagation(); setAssistantLang(l => l === 'en' ? 'hi' : 'en'); }}
              title="Switch language"
              aria-label="Switch assistant language"
            >
              {assistantLang === 'en' ? 'हिं' : 'EN'}
            </button>
            <button
              className="fv-assistant-voice-btn"
              onClick={(e) => {
                e.stopPropagation();
                if (voiceEnabled) { stopSpeaking(); setVoiceEnabled(false); }
                else { setVoiceEnabled(true); readCurrentStep(); }
              }}
              title={voiceEnabled ? 'Mute voice' : 'Enable voice'}
              aria-label={voiceEnabled ? 'Mute voice assistant' : 'Enable voice assistant'}
            >
              {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <ChevronRight size={18} className={`fv-assistant-chevron ${assistantOpen ? 'fv-assistant-chevron--open' : ''}`} />
          </div>
        </div>
        {assistantOpen && (
          <div className="fv-assistant-body">
            <h4>{currentAssistantStep.title}</h4>
            <p>{assistantLang === 'hi' ? currentAssistantStep.textHi : currentAssistantStep.text}</p>
            <div className="fv-assistant-nav">
              <button
                className="fv-assistant-nav-btn"
                disabled={assistantStep === 0}
                onClick={() => setAssistantStep(s => Math.max(0, s - 1))}
              >← Previous</button>
              <button
                className="fv-assistant-nav-btn"
                disabled={assistantStep >= assistantSteps.length - 1}
                onClick={() => setAssistantStep(s => Math.min(assistantSteps.length - 1, s + 1))}
              >Next →</button>
            </div>
          </div>
        )}
      </div>

      {/* ── SECTION A: Field Info Header ──────────────── */}
      <div className="fv-card fv-info-strip">
        <div className="fv-info-strip-row">
          <div className="fv-info-item">
            <User size={16} className="fv-info-icon" />
            <div>
              <span className="fv-info-label">Farmer</span>
              <span className="fv-info-value">{farmer?.name} ({farmer?.farmerId})</span>
            </div>
          </div>
          <div className="fv-info-item">
            <Sprout size={16} className="fv-info-icon" />
            <div>
              <span className="fv-info-label">Land</span>
              <span className="fv-info-value">{farmer?.landNumber} • {farmer?.landArea} acres</span>
            </div>
          </div>
          <div className="fv-info-item">
            <Leaf size={16} className="fv-info-icon" />
            <div>
              <span className="fv-info-label">Crop</span>
              <span className="fv-info-value">{cropName} {farmer?.insuredCrop !== cropName && <span className="fv-mismatch-inline">⚠ Insured: {farmer?.insuredCrop}</span>}</span>
            </div>
          </div>
          <div className="fv-info-item">
            <MapPin size={16} className="fv-info-icon" />
            <div>
              <span className="fv-info-label">Location</span>
              <span className="fv-info-value">{farmer?.village}, {farmer?.district}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION B: Growth Stage Timeline ──────────── */}
      <div className="fv-card">
        <h3 className="fv-section-title"><Clock size={18} /> Crop Growth Stage — {season}</h3>
        <div className="fv-timeline">
          {GROWTH_STAGES.map((stage, i) => (
            <button
              key={stage}
              className={`fv-timeline-step ${growthStage === stage ? 'fv-timeline-step--active' : ''} ${GROWTH_STAGES.indexOf(growthStage) > i ? 'fv-timeline-step--done' : ''}`}
              onClick={() => setGrowthStage(stage)}
              type="button"
              aria-label={`Select growth stage: ${stage}`}
            >
              <span className="fv-timeline-dot" />
              <span className="fv-timeline-label">{stage}</span>
            </button>
          ))}
        </div>
        {!growthStage && <p className="fv-hint">Select the current growth stage before capturing photos</p>}
      </div>

      {/* ── SECTION C: Geo-Tagged Photo Gallery ──────── */}
      <div className="fv-card">
        <h3 className="fv-section-title"><Camera size={18} /> Geo-Tagged Field Evidence</h3>

        <button
          className="fv-capture-btn"
          onClick={() => setShowCamera(true)}
          type="button"
          aria-label="Open camera to capture field photo"
        >
          <div className="fv-capture-btn-icon">
            <Camera size={28} />
          </div>
          <div className="fv-capture-btn-text">
            <span className="fv-capture-btn-title">Capture Field Photo</span>
            <span className="fv-capture-btn-sub">Opens device camera • Auto geo-tagged</span>
          </div>
          {photos.length > 0 && (
            <span className="fv-capture-count">{photos.length}</span>
          )}
        </button>

        {photos.length > 0 && (
          <div className="fv-photo-grid">
            {photos.map(photo => {
              const isGeoOk = photo.geoStatus === 'verified';
              const isQualityOk = photo.qualityStatus === 'ok';
              return (
                <div className="fv-photo-card" key={photo.id + photo.capturedAt}>
                  <div className="fv-photo-img-wrap">
                    <img src={photo.url} alt={photo.caption} />
                    <div className="fv-photo-overlay">
                      <span className="fv-photo-stage-tag">{photo.growthStage}</span>
                    </div>
                  </div>
                  <div className="fv-photo-meta">
                    <p className="fv-photo-caption">{photo.caption}</p>
                    <p className="fv-photo-datetime">
                      <Clock size={12} /> {formatDateTime(new Date(photo.capturedAt))}
                    </p>
                    <p className="fv-photo-gps">
                      <MapPin size={12} /> {photo.gps.lat.toFixed(4)}° N, {photo.gps.lng.toFixed(4)}° E
                    </p>
                    <div className="fv-photo-badges">
                      <span className={`fv-badge ${isGeoOk ? 'fv-badge--success' : 'fv-badge--warn'}`}>
                        {isGeoOk ? <ShieldCheck size={13} /> : <ShieldAlert size={13} />}
                        {isGeoOk ? 'Location Verified' : 'Location Mismatch — Flag for Review'}
                      </span>
                      <span className={`fv-badge ${isQualityOk ? 'fv-badge--success' : 'fv-badge--warn'}`}>
                        {isQualityOk ? <Eye size={13} /> : <ImageOff size={13} />}
                        {isQualityOk ? 'Quality OK' : 'Retake Suggested — Low Clarity/Lighting'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {photos.length === 0 && (
          <div className="fv-empty-photos">
            <Video size={32} />
            <p>No photos captured yet. Use the camera button above to start.</p>
          </div>
        )}
      </div>

      {/* ── SECTION D: AI-Assisted Damage Suggestion ──── */}
      {hasPhotos && growthStage && !aiDismissed && (
        <div className="fv-card fv-ai-card">
          <div className="fv-ai-header">
            <div className="fv-ai-header-left">
              <Sparkles size={18} />
              <span className="fv-ai-title">AI-Assisted Assessment</span>
            </div>
            <span className="fv-badge fv-badge--info">Unverified — Confirm or Override Below</span>
          </div>

          {hasGeoMismatch && aiSuggestion && (
            <div className="fv-ai-warning">
              <ShieldAlert size={16} />
              <span>Location mismatch detected on {geoFlaggedCount} photo{geoFlaggedCount > 1 ? 's' : ''} — please confirm field identity before accepting this assessment.</span>
            </div>
          )}

          {aiSuggestion === null ? (
            <div className="fv-ai-degraded">
              <ImageOff size={24} />
              <p className="fv-ai-degraded-title">Insufficient evidence quality for an automated read</p>
              <p className="fv-ai-degraded-text">One or more captured photos have been flagged for low clarity or poor lighting. Manual assessment is required for this verification.</p>
              <button className="fv-btn fv-btn--secondary" onClick={handleManualAssess}>
                <span>Assess Manually</span>
              </button>
            </div>
          ) : aiSuggestion ? (
            <div className="fv-ai-body">
              <div className="fv-ai-suggestion-grid">
                <div className="fv-ai-stat">
                  <span className="fv-ai-stat-label">Suggested Type</span>
                  <span className="fv-ai-stat-value">{aiSuggestion.type}</span>
                </div>
                <div className="fv-ai-stat">
                  <span className="fv-ai-stat-label">Suggested Level</span>
                  <span className="fv-ai-stat-value">{aiSuggestion.level}</span>
                </div>
                <div className="fv-ai-stat">
                  <span className="fv-ai-stat-label">Model Confidence</span>
                  <div className="fv-ai-confidence">
                    <div className="fv-ai-confidence-bar">
                      <div className="fv-ai-confidence-fill" style={{ width: `${Math.round(aiSuggestion.confidence * 100)}%` }} />
                    </div>
                    <span className="fv-ai-confidence-pct">{Math.round(aiSuggestion.confidence * 100)}%</span>
                  </div>
                </div>
              </div>
              <p className="fv-ai-rationale">{aiSuggestion.rationale}</p>
              <div className="fv-ai-actions">
                <button className="fv-btn fv-btn--primary" onClick={handleUseSuggestion}>
                  <CheckCircle2 size={18} />
                  <span>Use This Suggestion</span>
                </button>
                <button className="fv-btn fv-btn--secondary" onClick={handleManualAssess}>
                  <span>Assess Manually</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ── SECTION E: Damage Check Form ─────────────── */}
      <div className="fv-card">
        <h3 className="fv-section-title"><AlertTriangle size={18} /> Damage Assessment</h3>

        <div className="fv-form-group">
          <label className="fv-form-label">Damage Type</label>
          <div className="fv-pill-group">
            {DAMAGE_TYPES.map(type => (
              <button
                key={type}
                type="button"
                className={`fv-pill ${damageType === type ? 'fv-pill--active' : ''}`}
                onClick={() => setDamageType(type)}
                aria-pressed={damageType === type}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="fv-form-group">
          <label className="fv-form-label">Damage Level</label>
          <div className="fv-pill-group">
            {DAMAGE_LEVELS.map(level => (
              <button
                key={level}
                type="button"
                className={`fv-pill fv-pill--level fv-pill--level-${level.toLowerCase().replace(/\s+/g, '')} ${damageLevel === level ? 'fv-pill--active' : ''}`}
                onClick={() => setDamageLevel(level)}
                aria-pressed={damageLevel === level}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="fv-form-group">
          <label className="fv-form-label" htmlFor="fv-remarks">Agent Remarks</label>
          <textarea
            id="fv-remarks"
            className="fv-textarea"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value.slice(0, REMARKS_MAX))}
            placeholder="Approximately 40% of the crop area appears damaged. Field evidence collected and location verified."
            rows={4}
            aria-label="Agent remarks"
          />
          <div className="fv-char-count">{remarks.length} / {REMARKS_MAX}</div>
        </div>

        <div className="fv-checklist">
          <h4 className="fv-checklist-title">Evidence Readiness</h4>
          {readinessChecks.map((check, i) => (
            <div key={i} className={`fv-checklist-item ${check.ok ? 'fv-checklist-item--ok' : check.warn ? 'fv-checklist-item--warn' : 'fv-checklist-item--missing'}`}>
              {check.ok ? <CheckCircle2 size={16} /> : check.warn ? <AlertTriangle size={16} /> : <XCircle size={16} />}
              <span>{check.label}</span>
            </div>
          ))}
        </div>

        {hasGeoMismatch && (
          <label className="fv-mismatch-ack">
            <input
              type="checkbox"
              checked={mismatchAcknowledged}
              onChange={(e) => setMismatchAcknowledged(e.target.checked)}
            />
            <span>I have reviewed the location flag — the field identity has been confirmed on-site</span>
          </label>
        )}

        <button
          className="fv-btn fv-btn--primary fv-btn--submit"
          onClick={handleSubmit}
          disabled={!canSubmit}
          aria-label="Submit verification"
        >
          <Send size={18} />
          <span>Submit Verification</span>
        </button>
      </div>

      <div className="fv-note">
        <Info size={16} />
        <span>
          AI-assisted outputs in this screen are suggestions requiring human confirmation.
          DHAAN does not automatically approve or reject any insurance claim.
          The field agent's assessment is the recorded decision.
        </span>
      </div>
    </div>
  );
}
