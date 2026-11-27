import type { TreatmentId } from '../engine/types';

interface TreatmentArtworkProps {
  treatmentId: TreatmentId;
  className?: string;
}

export function TreatmentArtwork({ treatmentId, className = '' }: TreatmentArtworkProps) {
  if (treatmentId === 'hydrafacial') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#F5EFE6] via-[#EFE7DC] to-[#DCE8E2] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
          <defs>
            <radialGradient id="hfGlow" cx="65%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#C5A880" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#4A6B5D" stopOpacity="0.15" />
            </radialGradient>
          </defs>
          <rect width="400" height="260" fill="url(#hfGlow)" />
          <circle cx="290" cy="85" r="78" fill="#FFFFFF" fillOpacity="0.45" />
          <circle cx="290" cy="85" r="52" stroke="#C5A880" strokeWidth="1.5" fill="none" />
          <circle cx="130" cy="180" r="92" fill="#4A6B5D" fillOpacity="0.08" />
          <path
            d="M40 190 Q140 120 245 155 T380 110"
            stroke="#8C6B43"
            strokeWidth="1.5"
            strokeOpacity="0.55"
            fill="none"
          />
          <path
            d="M25 215 Q155 155 260 182 T390 142"
            stroke="#4A6B5D"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            fill="none"
          />
          <circle cx="290" cy="85" r="8" fill="#8C6B43" fillOpacity="0.65" />
        </svg>
      </div>
    );
  }

  if (treatmentId === 'botox') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EBE1] to-[#E5D7C5] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="bxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#C5A880" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#bxGrad)" />
          <path
            d="M80 220 C120 120, 230 60, 340 45"
            stroke="#1A1816"
            strokeWidth="1.4"
            strokeOpacity="0.22"
            fill="none"
          />
          <path
            d="M95 235 C140 140, 245 85, 355 72"
            stroke="#8C6B43"
            strokeWidth="1.5"
            strokeOpacity="0.55"
            fill="none"
          />
          <circle cx="235" cy="96" r="36" stroke="#C5A880" strokeWidth="1.2" fill="#FFFFFF" fillOpacity="0.45" />
          <circle cx="235" cy="96" r="4.5" fill="#1A1816" fillOpacity="0.7" />
          <circle cx="272" cy="74" r="3.5" fill="#8C6B43" />
          <circle cx="195" cy="128" r="3.5" fill="#8C6B43" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#23201D] via-[#2F2A25] to-[#4A3E31] ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <defs>
          <radialGradient id="rfGlow" cx="70%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#C5A880" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1A1816" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="260" fill="url(#rfGlow)" />
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4, 5, 6].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={170 + col * 28}
              cy={58 + row * 28}
              r={row === 2 && col === 3 ? 4 : 2.2}
              fill="#C5A880"
              fillOpacity={0.25 + (row + col) * 0.05}
            />
          ))
        )}
        <rect
          x="150"
          y="38"
          width="210"
          height="152"
          rx="16"
          stroke="#C5A880"
          strokeWidth="1"
          strokeOpacity="0.35"
          fill="none"
        />
      </svg>
    </div>
  );
}
