interface TopicDiagramProps {
  type: 'orbit' | 'spectrum' | 'gravity' | 'trajectory' | 'telemetry';
  coordinates: string;
}

export function TopicDiagram({ type, coordinates }: TopicDiagramProps) {
  return (
    <div className="relative w-full h-44 bg-[#080C17] border-b border-white/10 overflow-hidden select-none">
      <svg
        viewBox="0 0 400 180"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Subtle coordinate hairline grid */}
        <defs>
          <pattern id={`grid-${type}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(148, 163, 184, 0.07)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="180" fill={`url(#grid-${type})`} />

        {type === 'orbit' && (
          <g>
            <ellipse
              cx="200"
              cy="92"
              rx="145"
              ry="48"
              fill="none"
              stroke="rgba(96, 165, 250, 0.3)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <ellipse
              cx="200"
              cy="92"
              rx="92"
              ry="32"
              fill="none"
              stroke="rgba(148, 163, 184, 0.28)"
              strokeWidth="1"
            />
            <ellipse
              cx="200"
              cy="92"
              rx="48"
              ry="17"
              fill="none"
              stroke="rgba(245, 158, 11, 0.35)"
              strokeWidth="1"
            />
            <circle cx="200" cy="92" r="10" fill="#F59E0B" fillOpacity="0.85" />
            <circle cx="200" cy="92" r="18" fill="#F59E0B" fillOpacity="0.14" />
            <circle cx="292" cy="92" r="4" fill="#60A5FA" />
            <circle cx="96" cy="60" r="3.5" fill="#E2E8F0" />
            <line x1="200" y1="92" x2="292" y2="92" stroke="rgba(96,165,250,0.45)" strokeWidth="0.8" />
          </g>
        )}

        {type === 'spectrum' && (
          <g>
            <line x1="28" y1="138" x2="372" y2="138" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
            <line x1="28" y1="30" x2="28" y2="138" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
            <path
              d="M 32 128 C 68 126, 84 118, 108 72 C 122 45, 134 94, 152 108 C 176 124, 194 42, 214 54 C 236 66, 252 115, 278 96 C 304 78, 326 64, 344 106 L 368 124"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.8"
            />
            <path
              d="M 32 128 C 68 126, 84 118, 108 72 C 122 45, 134 94, 152 108 C 176 124, 194 42, 214 54 C 236 66, 252 115, 278 96 C 304 78, 326 64, 344 106 L 368 124 L 368 138 L 32 138 Z"
              fill="rgba(59, 130, 246, 0.1)"
            />
            <line x1="114" y1="36" x2="114" y2="138" stroke="rgba(245,158,11,0.5)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="210" y1="36" x2="210" y2="138" stroke="rgba(245,158,11,0.5)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="114" cy="64" r="3.5" fill="#F59E0B" />
            <circle cx="210" cy="52" r="3.5" fill="#F59E0B" />
          </g>
        )}

        {type === 'gravity' && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M 20 ${36 + i * 26} Q 200 ${54 + i * 32}, 380 ${36 + i * 26}`}
                fill="none"
                stroke={i === 2 ? 'rgba(96, 165, 250, 0.55)' : 'rgba(148, 163, 184, 0.22)'}
                strokeWidth="1"
              />
            ))}
            <circle cx="200" cy="94" r="24" fill="#06080F" stroke="#F59E0B" strokeWidth="1.5" />
            <circle cx="200" cy="94" r="36" fill="none" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" strokeDasharray="2 4" />
          </g>
        )}

        {type === 'trajectory' && (
          <g>
            <circle cx="72" cy="116" r="16" fill="rgba(59, 130, 246, 0.22)" stroke="#60A5FA" strokeWidth="1.2" />
            <circle cx="322" cy="64" r="9" fill="rgba(245, 158, 11, 0.25)" stroke="#F59E0B" strokeWidth="1.2" />
            <path
              d="M 86 108 C 145 44, 248 34, 314 62"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
            <path
              d="M 314 66 C 266 122, 164 142, 86 122"
              fill="none"
              stroke="rgba(148, 163, 184, 0.35)"
              strokeWidth="1"
            />
            <circle cx="208" cy="48" r="3.5" fill="#F8FAFC" />
          </g>
        )}

        {type === 'telemetry' && (
          <g>
            <circle cx="200" cy="92" r="56" fill="none" stroke="rgba(148, 163, 184, 0.18)" strokeWidth="1" />
            <circle cx="200" cy="92" r="36" fill="none" stroke="rgba(96, 165, 250, 0.28)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="120" y1="92" x2="280" y2="92" stroke="rgba(148, 163, 184, 0.16)" strokeWidth="0.8" />
            <line x1="200" y1="24" x2="200" y2="160" stroke="rgba(148, 163, 184, 0.16)" strokeWidth="0.8" />
            <path
              d="M 155 112 L 200 58 L 248 92 L 214 130 Z"
              fill="rgba(59, 130, 246, 0.16)"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <circle cx="200" cy="58" r="3" fill="#F59E0B" />
            <circle cx="248" cy="92" r="3" fill="#60A5FA" />
          </g>
        )}
      </svg>

      <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="truncate">{coordinates}</span>
        <span className="text-slate-500 uppercase">{type}</span>
      </div>
    </div>
  );
}
