import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  RotateCcw,
  Rocket,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  CARTOON_PLANETS,
  COMIC_EPISODES,
  SPACE_CADET_QUIZ,
  type CartoonBodyId,
  type ComicEpisode,
} from '../data/kidsSpaceData';
import { ROUTES } from '../lib/routes';

type ClubTab = 'planets' | 'comics' | 'quiz';

/**
 * Hand-crafted expressive SVG cartoon planet characters with bold comic ink outlines,
 * cute faces, rings, clouds, and personality props for school students.
 */
function CartoonPlanetSvg({
  id,
  size = 112,
  className = '',
}: {
  id: CartoonBodyId;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {id === 'sun' && (
        <g>
          {/* Cartoon rays */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <polygon
              key={deg}
              points="70,6 76,24 64,24"
              fill={deg % 60 === 0 ? '#FACC15' : '#FB923C'}
              stroke="#0F172A"
              strokeWidth="2.5"
              strokeLinejoin="round"
              transform={`rotate(${deg} 70 70)`}
            />
          ))}
          <circle cx="70" cy="70" r="42" fill="#FDE047" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="56" cy="54" r="10" fill="#FEF08A" opacity="0.7" />
          {/* Cool cartoon sunglasses */}
          <rect x="44" y="57" width="22" height="14" rx="5" fill="#0F172A" />
          <rect x="74" y="57" width="22" height="14" rx="5" fill="#0F172A" />
          <line x1="66" y1="62" x2="74" y2="62" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="48" y1="61" x2="54" y2="61" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="61" x2="84" y2="61" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          {/* Rosy cheeks & big grin */}
          <circle cx="44" cy="78" r="5" fill="#FB923C" opacity="0.75" />
          <circle cx="96" cy="78" r="5" fill="#FB923C" opacity="0.75" />
          <path d="M55 81 Q70 96 85 81" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'mercury' && (
        <g>
          {/* Speed motion lines */}
          <line x1="8" y1="54" x2="26" y2="54" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="4" y1="70" x2="22" y2="70" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
          <line x1="10" y1="86" x2="26" y2="86" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="74" cy="70" r="38" fill="#CBD5E1" stroke="#0F172A" strokeWidth="3.5" />
          {/* Cute craters */}
          <circle cx="54" cy="48" r="7" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
          <circle cx="96" cy="52" r="5.5" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
          <circle cx="92" cy="92" r="6" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
          {/* Wide excited eyes */}
          <circle cx="62" cy="68" r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="86" cy="68" r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="64" cy="68" r="3" fill="#0F172A" />
          <circle cx="88" cy="68" r="3" fill="#0F172A" />
          <path d="M64 84 Q74 92 84 84" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'venus' && (
        <g>
          <circle cx="70" cy="70" r="44" fill="#FDBA74" stroke="#0F172A" strokeWidth="3.5" />
          {/* Swirling golden cloud ribbons */}
          <path d="M31 58 Q70 46 109 58" stroke="#FEF08A" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
          <path d="M28 84 Q70 96 112 84" stroke="#FB923C" strokeWidth="7" strokeLinecap="round" opacity="0.55" />
          {/* Backwards spin arrow badge */}
          <path d="M98 22 A14 14 0 0 0 76 18" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" fill="none" />
          <polygon points="73,19 82,13 80,23" fill="#FDE047" />
          {/* Cute eyes with eyelashes */}
          <circle cx="56" cy="66" r="5.5" fill="#0F172A" />
          <circle cx="84" cy="66" r="5.5" fill="#0F172A" />
          <circle cx="54" cy="64" r="2" fill="#FFFFFF" />
          <circle cx="82" cy="64" r="2" fill="#FFFFFF" />
          <line x1="48" y1="60" x2="52" y2="62" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="92" y1="60" x2="88" y2="62" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="46" cy="76" r="5.5" fill="#FB7185" opacity="0.65" />
          <circle cx="94" cy="76" r="5.5" fill="#FB7185" opacity="0.65" />
          <path d="M60 79 Q70 88 80 79" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'earth' && (
        <g>
          {/* Main blue planet */}
          <circle cx="64" cy="72" r="42" fill="#38BDF8" stroke="#0F172A" strokeWidth="3.5" />
          {/* Cartoon continents */}
          <path d="M34 55 Q46 42 60 50 Q55 66 42 70 Q30 68 34 55 Z" fill="#4ADE80" stroke="#166534" strokeWidth="1.5" />
          <path d="M74 44 Q92 48 96 64 Q84 72 74 62 Z" fill="#4ADE80" stroke="#166534" strokeWidth="1.5" />
          <path d="M52 88 Q68 84 78 96 Q64 108 50 100 Z" fill="#4ADE80" stroke="#166534" strokeWidth="1.5" />
          {/* Fluffy white cloud */}
          <ellipse cx="44" cy="44" rx="11" ry="5" fill="#FFFFFF" opacity="0.88" />
          {/* Happy face */}
          <circle cx="52" cy="70" r="5" fill="#0F172A" />
          <circle cx="76" cy="70" r="5" fill="#0F172A" />
          <circle cx="50.5" cy="68.5" r="1.8" fill="#FFFFFF" />
          <circle cx="74.5" cy="68.5" r="1.8" fill="#FFFFFF" />
          <circle cx="43" cy="78" r="4.5" fill="#F472B6" opacity="0.65" />
          <circle cx="85" cy="78" r="4.5" fill="#F472B6" opacity="0.65" />
          <path d="M54 81 Q64 92 74 81" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          {/* Tiny smiling Moon buddy! */}
          <circle cx="116" cy="40" r="14" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.8" />
          <circle cx="112" cy="39" r="1.8" fill="#0F172A" />
          <circle cx="120" cy="39" r="1.8" fill="#0F172A" />
          <path d="M113 44 Q116 47 119 44" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'mars' && (
        <g>
          {/* Cute rover antenna on top */}
          <line x1="70" y1="30" x2="70" y2="14" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="70" cy="12" r="5" fill="#34D399" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="70" cy="72" r="42" fill="#EA580C" stroke="#0F172A" strokeWidth="3.5" />
          {/* Polar ice cap hat */}
          <path d="M46 37 Q70 26 94 37 Q70 43 46 37 Z" fill="#F8FAFC" />
          {/* Dusty patches */}
          <circle cx="46" cy="86" r="8" fill="#C2410C" opacity="0.65" />
          <circle cx="96" cy="60" r="6" fill="#C2410C" opacity="0.65" />
          {/* Adventurous eyes & freckles */}
          <circle cx="56" cy="68" r="5.5" fill="#0F172A" />
          <circle cx="84" cy="68" r="5.5" fill="#0F172A" />
          <circle cx="54.5" cy="66.5" r="2" fill="#FFFFFF" />
          <circle cx="82.5" cy="66.5" r="2" fill="#FFFFFF" />
          <circle cx="46" cy="76" r="1.8" fill="#7C2D12" />
          <circle cx="50" cy="79" r="1.8" fill="#7C2D12" />
          <circle cx="90" cy="79" r="1.8" fill="#7C2D12" />
          <circle cx="94" cy="76" r="1.8" fill="#7C2D12" />
          <path d="M58 83 Q70 93 83 81" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'jupiter' && (
        <g>
          <circle cx="70" cy="70" r="49" fill="#FDBA74" stroke="#0F172A" strokeWidth="3.5" />
          {/* Colorful cloud bands clipped visually */}
          <path d="M24 54 Q70 48 116 54" stroke="#C2410C" strokeWidth="8" opacity="0.7" />
          <path d="M22 72 Q70 78 118 72" stroke="#FEF3C7" strokeWidth="9" opacity="0.82" />
          <path d="M26 92 Q70 98 114 92" stroke="#9A3412" strokeWidth="7" opacity="0.65" />
          {/* Iconic Great Red Spot cheek swirl */}
          <ellipse cx="98" cy="84" rx="12" ry="7.5" fill="#DC2626" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M92 84 Q98 80 104 84" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Cheerful boss eyes */}
          <circle cx="54" cy="64" r="6" fill="#0F172A" />
          <circle cx="84" cy="64" r="6" fill="#0F172A" />
          <circle cx="52" cy="62" r="2.2" fill="#FFFFFF" />
          <circle cx="82" cy="62" r="2.2" fill="#FFFFFF" />
          <path d="M56 79 Q69 90 82 79" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'saturn' && (
        <g>
          {/* Back half of cartoon hula rings */}
          <ellipse
            cx="70"
            cy="72"
            rx="62"
            ry="20"
            transform="rotate(-16 70 72)"
            stroke="#FDE047"
            strokeWidth="12"
            fill="none"
          />
          <ellipse
            cx="70"
            cy="72"
            rx="62"
            ry="20"
            transform="rotate(-16 70 72)"
            stroke="#0F172A"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Saturn body */}
          <circle cx="70" cy="70" r="35" fill="#FDE68A" stroke="#0F172A" strokeWidth="3.5" />
          <path d="M38 62 Q70 58 102 62" stroke="#F59E0B" strokeWidth="6" opacity="0.5" />
          {/* Cute face above front ring */}
          <circle cx="58" cy="63" r="4.8" fill="#0F172A" />
          <circle cx="82" cy="63" r="4.8" fill="#0F172A" />
          <circle cx="56.5" cy="61.5" r="1.8" fill="#FFFFFF" />
          <circle cx="80.5" cy="61.5" r="1.8" fill="#FFFFFF" />
          <path d="M62 73 Q70 80 78 73" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Front ribbon of rings crossing planet belly */}
          <path
            d="M12 86 C36 98 104 82 128 58"
            stroke="#FEF08A"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M12 86 C36 98 104 82 128 58"
            stroke="#D97706"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="6 6"
            fill="none"
          />
        </g>
      )}

      {id === 'uranus' && (
        <g>
          {/* Sideways vertical ice ring */}
          <ellipse
            cx="70"
            cy="70"
            rx="16"
            ry="58"
            transform="rotate(14 70 70)"
            stroke="#A5F3FC"
            strokeWidth="5"
            fill="none"
          />
          <circle cx="70" cy="70" r="39" fill="#67E8F9" stroke="#0F172A" strokeWidth="3.5" />
          {/* Playful tilted sideways face */}
          <g transform="rotate(86 70 70)">
            <circle cx="57" cy="65" r="5" fill="#0F172A" />
            <circle cx="83" cy="65" r="5" fill="#0F172A" />
            <circle cx="55.5" cy="63.5" r="1.8" fill="#FFFFFF" />
            <circle cx="81.5" cy="63.5" r="1.8" fill="#FFFFFF" />
            <circle cx="48" cy="74" r="4.5" fill="#F472B6" opacity="0.55" />
            <circle cx="92" cy="74" r="4.5" fill="#F472B6" opacity="0.55" />
            <path d="M60 77 Q70 85 80 77" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        </g>
      )}

      {id === 'neptune' && (
        <g>
          {/* Supersonic wind swirls */}
          <path d="M12 46 Q24 38 34 46" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M104 98 Q118 90 128 98" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="70" cy="70" r="41" fill="#3B82F6" stroke="#0F172A" strokeWidth="3.5" />
          <path d="M34 56 Q70 48 106 56" stroke="#60A5FA" strokeWidth="6" opacity="0.7" />
          {/* Cozy chilly scarf */}
          <path d="M36 90 Q70 102 104 90" stroke="#F43F5E" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M90 94 L112 108" stroke="#F43F5E" strokeWidth="8" strokeLinecap="round" />
          {/* Eyes & whistling 'o' wind mouth */}
          <circle cx="56" cy="65" r="5.5" fill="#0F172A" />
          <circle cx="84" cy="65" r="5.5" fill="#0F172A" />
          <circle cx="54.5" cy="63.5" r="2" fill="#FFFFFF" />
          <circle cx="82.5" cy="63.5" r="2" fill="#FFFFFF" />
          <circle cx="70" cy="79" r="5" fill="#0F172A" />
          <circle cx="70" cy="79" r="2" fill="#93C5FD" />
        </g>
      )}
    </svg>
  );
}

/**
 * Hand-crafted cartoon illustrations for each 3-panel comic episode.
 */
function ComicPanelArt({ scene }: { scene: ComicEpisode['panels'][number]['scene'] }) {
  return (
    <svg
      viewBox="0 0 260 132"
      className="w-full h-32 rounded-lg border-2 border-slate-950 bg-[#0D1633]"
      aria-hidden="true"
    >
      {/* Twinkling cartoon stars */}
      <circle cx="24" cy="20" r="2" fill="#FDE047" />
      <circle cx="232" cy="24" r="2.2" fill="#FFFFFF" />
      <circle cx="195" cy="16" r="1.6" fill="#7DD3FC" />
      <circle cx="62" cy="112" r="1.8" fill="#FFFFFF" />

      {scene === 'daynight-spin' && (
        <g>
          {/* Sun rays from left */}
          <circle cx="14" cy="66" r="34" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
          <line x1="56" y1="44" x2="88" y2="48" stroke="#FDE047" strokeWidth="3" strokeDasharray="5 4" />
          <line x1="58" y1="66" x2="90" y2="66" stroke="#FDE047" strokeWidth="3" strokeDasharray="5 4" />
          <line x1="56" y1="88" x2="88" y2="84" stroke="#FDE047" strokeWidth="3" strokeDasharray="5 4" />
          {/* Earth half bright, half sleepy night */}
          <circle cx="152" cy="66" r="36" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <path d="M152 30 A36 36 0 0 0 152 102 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          <text x="122" y="70" fill="#0F172A" fontSize="11" fontWeight="700">DAY</text>
          <text x="157" y="70" fill="#FDE047" fontSize="10" fontWeight="700">NIGHT</text>
          <path d="M132 22 Q152 10 172 22" stroke="#34D399" strokeWidth="3" fill="none" strokeLinecap="round" />
          <polygon points="175,24 166,18 171,14" fill="#34D399" />
        </g>
      )}

      {scene === 'daynight-tilt' && (
        <g>
          <line x1="130" y1="14" x2="130" y2="118" stroke="#64748B" strokeWidth="2" strokeDasharray="4 4" />
          <g transform="rotate(23.5 130 66)">
            <line x1="130" y1="16" x2="130" y2="116" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="130" cy="66" r="32" fill="#38BDF8" stroke="#0F172A" strokeWidth="3" />
            <path d="M108 55 Q122 44 134 58 Q120 70 108 55 Z" fill="#4ADE80" />
            <circle cx="122" cy="66" r="3.5" fill="#0F172A" />
            <circle cx="138" cy="66" r="3.5" fill="#0F172A" />
            <path d="M123 75 Q130 82 137 75" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
          <text x="166" y="34" fill="#FDE047" fontSize="12" fontWeight="700">23.5° Tilt!</text>
        </g>
      )}

      {scene === 'daynight-seasons' && (
        <g>
          <ellipse cx="130" cy="68" rx="86" ry="34" stroke="#475569" strokeWidth="2" strokeDasharray="5 5" fill="none" />
          <circle cx="130" cy="68" r="22" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
          {/* Left Earth: Summer North */}
          <circle cx="48" cy="68" r="18" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          <text x="20" y="106" fill="#FDE047" fontSize="10" fontWeight="700">SUMMER</text>
          {/* Right Earth: Winter North */}
          <circle cx="212" cy="68" r="18" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          <text x="190" y="106" fill="#7DD3FC" fontSize="10" fontWeight="700">WINTER</text>
        </g>
      )}

      {scene === 'rocket-push' && (
        <g>
          {/* Cartoon rocket blasting upward */}
          <path d="M130 16 C144 32 146 58 144 82 L116 82 C114 58 116 32 130 16 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
          <path d="M130 16 C137 24 140 32 142 38 L118 38 C120 32 123 24 130 16 Z" fill="#F43F5E" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="130" cy="56" r="8" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="116,66 102,86 116,82" fill="#F43F5E" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="144,66 158,86 144,82" fill="#F43F5E" stroke="#0F172A" strokeWidth="2.5" />
          {/* Flame puff */}
          <path d="M120 84 Q130 124 140 84 Z" fill="#FB923C" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M125 84 Q130 110 135 84 Z" fill="#FDE047" />
          <text x="166" y="46" fill="#34D399" fontSize="11" fontWeight="700">UP ↑</text>
          <text x="166" y="104" fill="#FB923C" fontSize="11" fontWeight="700">GAS ↓</text>
        </g>
      )}

      {scene === 'rocket-stages' && (
        <g>
          {/* Upper stage flying ahead */}
          <g transform="translate(46, -6) rotate(26 130 56)">
            <path d="M130 22 C140 34 142 50 140 66 L120 66 C118 50 120 34 130 22 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="130" cy="46" r="5" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
            <path d="M124 67 Q130 86 136 67 Z" fill="#FACC15" />
          </g>
          {/* Dropped empty booster */}
          <g transform="translate(-44, 24) rotate(28 130 70)">
            <rect x="118" y="54" width="24" height="34" rx="4" fill="#94A3B8" stroke="#0F172A" strokeWidth="2.5" />
            <text x="72" y="104" fill="#CBD5E1" fontSize="10" fontWeight="700">Empty Stage Drops!</text>
          </g>
        </g>
      )}

      {scene === 'rocket-orbit' && (
        <g>
          <circle cx="130" cy="142" r="96" fill="#1D4ED8" stroke="#38BDF8" strokeWidth="4" />
          <path d="M30 58 Q130 14 230 58" stroke="#34D399" strokeWidth="3" strokeDasharray="7 5" fill="none" />
          {/* Orbiting mini capsule */}
          <g transform="translate(130, 32)">
            <ellipse cx="0" cy="0" rx="16" ry="8" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="4" cy="0" r="3.5" fill="#38BDF8" />
          </g>
          <text x="86" y="104" fill="#E0F2FE" fontSize="11" fontWeight="700">28,000 km/h Orbit!</text>
        </g>
      )}

      {scene === 'moon-sunlight' && (
        <g>
          <circle cx="24" cy="66" r="28" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
          <line x1="60" y1="48" x2="108" y2="54" stroke="#FDE047" strokeWidth="3" strokeDasharray="5 4" />
          <line x1="60" y1="66" x2="108" y2="66" stroke="#FDE047" strokeWidth="3" strokeDasharray="5 4" />
          <line x1="60" y1="84" x2="108" y2="78" stroke="#FDE047" strokeWidth="3" strokeDasharray="5 4" />
          <circle cx="164" cy="66" r="34" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <path d="M164 32 A34 34 0 0 0 164 100 Z" fill="#F1F5F9" stroke="#0F172A" strokeWidth="2.5" />
          <text x="137" y="116" fill="#FDE047" fontSize="10" fontWeight="700">Sunlit Half</text>
        </g>
      )}

      {scene === 'moon-orbit' && (
        <g>
          <circle cx="130" cy="66" r="44" stroke="#64748B" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
          <circle cx="130" cy="66" r="20" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="174" cy="66" r="10" fill="#F1F5F9" stroke="#0F172A" strokeWidth="2" />
          <circle cx="130" cy="22" r="10" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
          <circle cx="86" cy="66" r="10" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="130" cy="110" r="10" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
        </g>
      )}

      {scene === 'moon-phases' && (
        <g>
          {/* 5 mini phase icons */}
          {[
            { x: 34, label: 'New', mode: 'new' },
            { x: 82, label: 'Crescent', mode: 'crescent' },
            { x: 130, label: 'Half', mode: 'half' },
            { x: 178, label: 'Gibbous', mode: 'gibbous' },
            { x: 226, label: 'Full', mode: 'full' },
          ].map((p) => (
            <g key={p.label}>
              <circle cx={p.x} cy="56" r="17" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
              {p.mode === 'crescent' && (
                <path d={`M${p.x} 39 A17 17 0 0 1 ${p.x} 73 A10 17 0 0 0 ${p.x} 39 Z`} fill="#FDE047" />
              )}
              {p.mode === 'half' && (
                <path d={`M${p.x} 39 A17 17 0 0 1 ${p.x} 73 Z`} fill="#FDE047" />
              )}
              {p.mode === 'gibbous' && (
                <path d={`M${p.x - 4} 39 A17 17 0 1 1 ${p.x - 4} 73 A8 17 0 0 1 ${p.x - 4} 39 Z`} fill="#FDE047" />
              )}
              {p.mode === 'full' && <circle cx={p.x} cy="56" r="16" fill="#FDE047" />}
              <text x={p.x} y="96" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">
                {p.label}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

interface KidsSpaceCartoonSectionProps {
  standalonePage?: boolean;
}

export function KidsSpaceCartoonSection({
  standalonePage = false,
}: KidsSpaceCartoonSectionProps) {
  const initialParams =
    standalonePage && typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;
  const paramTab = initialParams?.get('tab');
  const paramPlanet = initialParams?.get('planet');
  const paramComic = initialParams?.get('comic');

  const [activeTab, setActiveTab] = useState<ClubTab>(() =>
    paramTab === 'planets' || paramTab === 'comics' || paramTab === 'quiz' ? paramTab : 'planets'
  );
  const [selectedPlanetId, setSelectedPlanetId] = useState<CartoonBodyId>(() => {
    if (paramPlanet && CARTOON_PLANETS.some((p) => p.id === paramPlanet)) {
      return paramPlanet as CartoonBodyId;
    }
    return 'saturn';
  });
  const [activeEpisodeId, setActiveEpisodeId] = useState<string>(() => {
    if (paramComic && COMIC_EPISODES.some((ep) => ep.id === paramComic)) {
      return paramComic;
    }
    return COMIC_EPISODES[0].id;
  });

  // Space Cadet Quiz state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const activePlanet =
    CARTOON_PLANETS.find((p) => p.id === selectedPlanetId) ?? CARTOON_PLANETS[0];
  const activeEpisode =
    COMIC_EPISODES.find((ep) => ep.id === activeEpisodeId) ?? COMIC_EPISODES[0];
  const currentQuestion = SPACE_CADET_QUIZ[quizIndex] ?? SPACE_CADET_QUIZ[0];

  const handleAnswer = (optionIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 >= SPACE_CADET_QUIZ.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    }
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizFinished(false);
  };

  const cadetRank =
    score >= 6
      ? 'Galaxy Captain'
      : score >= 4
        ? 'Moon Walker'
        : score >= 2
          ? 'Rocket Rookie'
          : 'Curious Stargazer';

  const HeadingTag = standalonePage ? 'h1' : 'h2';

  return (
    <section
      id="space-club"
      aria-labelledby="kids-space-club-heading"
      className={
        standalonePage
          ? 'pt-8 sm:pt-12 pb-20'
          : 'py-14 sm:py-18 border-t border-white/10 bg-[#090F22]/85'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Comic-Book Header Banner */}
        <div className="rounded-2xl border-2 border-[#FACC15]/70 bg-[#121B3A]/95 p-6 sm:p-8 shadow-[6px_6px_0_rgba(0,0,0,0.65)] mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FACC15]">
                <Rocket className="w-4 h-4" />
                <span>Junior Space Club · Fun Zone for School Students</span>
              </div>
              <HeadingTag
                id="kids-space-club-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 leading-tight"
              >
                Cartoon Solar System &amp; Cosmic Comic Academy
              </HeadingTag>
              <p className="text-sm sm:text-base text-slate-200 mt-2.5 leading-relaxed">
                Meet our talking cartoon planets, read quick 3-panel space science comics, and
                test your astronaut brain in the Space Cadet Quiz!
              </p>
            </div>

            {/* Interactive Mode Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Junior Space Club activities"
              className="flex flex-wrap items-center gap-2 shrink-0"
            >
              {(
                [
                  { id: 'planets', label: 'Meet the Planets', icon: Sparkles },
                  { id: 'comics', label: 'Space Comics', icon: BookOpen },
                  { id: 'quiz', label: 'Cadet Quiz', icon: HelpCircle },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#FACC15] text-slate-950 border-slate-950 shadow-[3px_3px_0_#020617]'
                        : 'bg-[#0C132B] text-slate-200 border-white/20 hover:border-[#FACC15]/70 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* TAB 1: MEET THE CARTOON PLANET SQUAD */}
        {activeTab === 'planets' && (
          <div className="space-y-6">
            {/* Clickable Cartoon Character Lineup */}
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
              {CARTOON_PLANETS.map((planet) => {
                const isSelected = planet.id === activePlanet.id;
                return (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => setSelectedPlanetId(planet.id)}
                    aria-pressed={isSelected}
                    className={`group rounded-2xl border-2 p-2.5 flex flex-col items-center text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A2652] border-[#FACC15] shadow-[4px_4px_0_#020617] -translate-y-1'
                        : 'bg-[#0E1630]/92 border-white/15 hover:border-sky-400/70 hover:-translate-y-0.5'
                    }`}
                  >
                    <CartoonPlanetSvg
                      id={planet.id}
                      size={66}
                      className="transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="font-display text-xs font-bold text-white mt-1.5 leading-tight">
                      {planet.name.split(' ').slice(-1)[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Big Comic Spotlight Stage for the Selected Cartoon Planet */}
            <div className="rounded-2xl border-2 border-white/20 bg-[#101836]/95 p-6 sm:p-8 shadow-[6px_6px_0_rgba(0,0,0,0.65)] grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              {/* Left 5 Columns: Expressive Cartoon Character + Speech Bubble */}
              <div className="lg:col-span-5 flex flex-col items-center text-center">
                {/* Comic Speech Bubble */}
                <div className="relative w-full rounded-2xl border-2 border-slate-950 bg-white text-slate-950 p-4 shadow-[4px_4px_0_#020617] text-left mb-5">
                  <p className="text-sm font-semibold leading-relaxed">
                    “{activePlanet.speechBubble}”
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-r-2 border-b-2 border-slate-950 rotate-45"
                  />
                </div>

                {/* Big Character Portrait */}
                <div
                  className="w-44 h-44 sm:w-48 sm:h-48 rounded-full border-2 border-white/15 flex items-center justify-center"
                  style={{ backgroundColor: activePlanet.badgeBg }}
                >
                  <CartoonPlanetSvg id={activePlanet.id} size={164} />
                </div>

                <div className="mt-4">
                  <div
                    className="text-xs font-bold uppercase tracking-[0.18em]"
                    style={{ color: activePlanet.accentColor }}
                  >
                    {activePlanet.nickname}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    {activePlanet.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{activePlanet.tagline}</p>
                </div>
              </div>

              {/* Right 7 Columns: Kid-Friendly Fact Cards & Stats */}
              <div className="lg:col-span-7 space-y-4">
                {/* Superpower & Cool Fact Comic Callouts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border-2 border-sky-400/50 bg-[#0B1228] p-4 shadow-[3px_3px_0_#020617]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Planet Superpower
                    </div>
                    <p className="text-sm text-white font-medium mt-1.5 leading-relaxed">
                      {activePlanet.superpower}
                    </p>
                  </div>

                  <div className="rounded-xl border-2 border-[#FACC15]/55 bg-[#0B1228] p-4 shadow-[3px_3px_0_#020617]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                      Size Imagination Trick
                    </div>
                    <p className="text-sm text-white font-medium mt-1.5 leading-relaxed">
                      {activePlanet.sizeAnalogy}
                    </p>
                  </div>
                </div>

                {/* Whoa! Mind-Blowing Fact Box */}
                <div className="rounded-xl border-2 border-emerald-400/50 bg-[#0A1D24] p-4 shadow-[3px_3px_0_#020617]">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    Whoa! Mind-Blowing Space Fact
                  </div>
                  <p className="text-sm text-slate-100 mt-1.5 leading-relaxed">
                    {activePlanet.coolFact}
                  </p>
                </div>

                {/* Clean Tabular School Quick Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
                  <div className="rounded-xl border border-white/15 bg-[#0B1228] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      1 Day
                    </div>
                    <div className="text-sm font-bold text-white mt-1">
                      {activePlanet.stats.dayLength}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-[#0B1228] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      1 Year
                    </div>
                    <div className="text-sm font-bold text-white mt-1">
                      {activePlanet.stats.yearLength}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-[#0B1228] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Moons
                    </div>
                    <div className="text-sm font-bold text-white mt-1">
                      {activePlanet.stats.moons}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-[#0B1228] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Weather
                    </div>
                    <div className="text-sm font-bold text-white mt-1">
                      {activePlanet.stats.temperature}
                    </div>
                  </div>
                </div>

                {/* Action Link to Explore the 3D Solar System */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    Want to see {activePlanet.name.split(' ').slice(-1)[0]} moving in 3D space?
                  </p>
                  <a
                    href={ROUTES.solarSystem3D}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-slate-950 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold shadow-[3px_3px_0_#020617] transition-colors"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Fly in 3D Solar System</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 3-PANEL CARTOON SPACE COMICS */}
        {activeTab === 'comics' && (
          <div className="space-y-6">
            {/* Episode Selector */}
            <div className="flex flex-wrap items-center gap-3">
              {COMIC_EPISODES.map((ep) => {
                const isSelected = ep.id === activeEpisode.id;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => setActiveEpisodeId(ep.id)}
                    className={`px-4 py-2.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A2652] border-[#FACC15] text-white shadow-[3px_3px_0_#020617]'
                        : 'bg-[#0E1630]/90 border-white/15 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
                      {ep.badge}
                    </div>
                    <div className="font-display text-sm font-bold mt-0.5">{ep.title}</div>
                  </button>
                );
              })}
            </div>

            {/* 3-Panel Illustrated Comic Strip */}
            <div className="rounded-2xl border-2 border-white/20 bg-[#101836]/95 p-6 shadow-[6px_6px_0_rgba(0,0,0,0.65)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {activeEpisode.title}
                </h3>
                <span className="text-xs font-mono text-sky-300">{activeEpisode.badge}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {activeEpisode.panels.map((panel) => (
                  <div
                    key={panel.panelNumber}
                    className="rounded-xl border-2 border-slate-950 bg-[#18244D] p-4 shadow-[4px_4px_0_#020617] flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15] mb-2">
                        {panel.panelNumber}
                      </div>
                      <ComicPanelArt scene={panel.scene} />
                      <p className="text-sm font-semibold text-white mt-3 leading-snug">
                        {panel.caption}
                      </p>
                    </div>
                    <div className="rounded-lg border-2 border-slate-950 bg-white text-slate-950 px-3 py-2 text-xs font-bold leading-snug">
                      {panel.speech}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border-2 border-emerald-400/50 bg-[#0A1D24] px-4 py-3 text-sm text-emerald-100 font-medium">
                {activeEpisode.takeaway}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INTERACTIVE SPACE CADET QUIZ */}
        {activeTab === 'quiz' && (
          <div className="rounded-2xl border-2 border-white/20 bg-[#101836]/95 p-6 sm:p-8 shadow-[6px_6px_0_rgba(0,0,0,0.65)] max-w-3xl mx-auto">
            {quizFinished ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-2xl border-2 border-slate-950 bg-[#FACC15] text-slate-950 flex items-center justify-center mx-auto shadow-[4px_4px_0_#020617]">
                  <Award className="w-9 h-9" />
                </div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15] mt-4">
                  Mission Complete!
                </div>
                <h3 className="font-display text-3xl font-bold text-white mt-1">
                  Rank Earned: {cadetRank}
                </h3>
                <p className="font-mono tabular-nums text-lg text-emerald-300 font-bold mt-2">
                  Score: {score} / {SPACE_CADET_QUIZ.length}
                </p>
                <p className="text-sm text-slate-300 mt-3 max-w-md mx-auto leading-relaxed">
                  {score >= 5
                    ? 'Amazing cosmic brainpower! You’re ready to pilot a mission past Saturn’s rings!'
                    : 'Great exploring, Space Cadet! Click through the cartoon planets and comics to beat your high score.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-slate-950 bg-[#FACC15] hover:bg-yellow-300 text-slate-950 text-sm font-bold shadow-[3px_3px_0_#020617] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Play Quiz Again</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('planets')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-white/20 hover:border-white/40 text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Meet the Planets</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                    Question {quizIndex + 1} of {SPACE_CADET_QUIZ.length}
                  </span>
                  <span className="font-mono tabular-nums text-xs font-bold text-emerald-300">
                    Score: {score} / {SPACE_CADET_QUIZ.length}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-5 leading-snug">
                  {currentQuestion.question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {currentQuestion.options.map((opt, idx) => {
                    const hasAnswered = selectedAnswer !== null;
                    const isPicked = selectedAnswer === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let styleClass =
                      'bg-[#0B1228] border-white/20 text-slate-100 hover:border-[#FACC15] hover:bg-[#17234B]';
                    if (hasAnswered) {
                      if (isCorrect) {
                        styleClass =
                          'bg-emerald-500/20 border-emerald-400 text-white shadow-[3px_3px_0_#020617]';
                      } else if (isPicked && !isCorrect) {
                        styleClass = 'bg-rose-500/20 border-rose-400 text-rose-100';
                      } else {
                        styleClass = 'bg-[#0B1228]/60 border-white/10 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => handleAnswer(idx)}
                        className={`p-4 rounded-xl border-2 text-left text-sm font-semibold transition-all flex items-center justify-between gap-2 ${
                          hasAnswered ? 'cursor-default' : 'cursor-pointer'
                        } ${styleClass}`}
                      >
                        <span>{opt}</span>
                        {hasAnswered && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        )}
                        {hasAnswered && isPicked && !isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null && (
                  <div className="mt-6 rounded-xl border-2 border-slate-950 bg-white text-slate-950 p-4 shadow-[4px_4px_0_#020617] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-sm font-semibold leading-relaxed">
                      {selectedAnswer === currentQuestion.correctIndex ? 'Spot on! ' : 'Good try! '}
                      {currentQuestion.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <span>
                        {quizIndex + 1 >= SPACE_CADET_QUIZ.length ? 'See My Rank' : 'Next Question'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
