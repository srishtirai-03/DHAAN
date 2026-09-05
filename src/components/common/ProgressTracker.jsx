import { Check } from "lucide-react";

const stages = ["Applied", "Under Review", "Approved", "Active"];

export default function ProgressTracker({ currentStage = 1 }) {
  return (
    <div className="progress-tracker">
      {stages.map((stage, idx) => {
        const stageNum = idx + 1;
        const isCompleted = stageNum < currentStage;
        const isCurrent = stageNum === currentStage;

        return (
          <div key={stage} style={{ display: "contents" }}>
            <div
              className={`progress-step ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}`}
            >
              <div className="progress-step-circle">
                {isCompleted ? <Check size={18} /> : stageNum}
              </div>
              <span className="progress-step-label">{stage}</span>
            </div>
            {idx < stages.length - 1 && (
              <div className={`progress-connector ${isCompleted ? "completed" : ""}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
