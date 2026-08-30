import React from 'react';

interface HealthScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export const HealthScoreRing: React.FC<HealthScoreRingProps> = ({
  score,
  size = 84,
  strokeWidth = 8,
  showLabel = true,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  let strokeColor = '#10b981'; // green > 80
  let textColor = 'text-emerald-700';
  let badgeBg = 'bg-emerald-50 text-emerald-800 border-emerald-200';
  let statusText = 'Optimal Health';

  if (clampedScore < 60) {
    strokeColor = '#ef4444'; // red
    textColor = 'text-rose-700';
    badgeBg = 'bg-rose-50 text-rose-800 border-rose-200';
    statusText = 'Critical Attention';
  } else if (clampedScore < 80) {
    strokeColor = '#f59e0b'; // amber
    textColor = 'text-amber-700';
    badgeBg = 'bg-amber-50 text-amber-800 border-amber-200';
    statusText = 'Service Due';
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className={`text-xl font-bold tracking-tight ${textColor}`}>{clampedScore}</span>
          <span className="text-[10px] text-slate-400 font-medium -mt-1">/ 100</span>
        </div>
      </div>

      {showLabel && (
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Health Score</span>
          <span className={`inline-flex items-center px-2 py-0.5 mt-0.5 rounded text-xs font-medium border ${badgeBg}`}>
            {statusText}
          </span>
        </div>
      )}
    </div>
  );
};
