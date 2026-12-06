interface UniverseOriginIconProps {
  className?: string;
}

/**
 * Custom cosmic origin emblem depicting the primordial spark,
 * expanding spacetime wave rings, and radiating newborn starlight.
 */
export function UniverseOriginIcon({ className = 'w-5 h-5' }: UniverseOriginIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer dashed cosmic expansion ring */}
      <circle
        cx="12"
        cy="12"
        r="9.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="2.5 2.5"
        opacity="0.55"
      />
      {/* Mid inflation ring */}
      <circle
        cx="12"
        cy="12"
        r="5.75"
        stroke="currentColor"
        strokeWidth="1.35"
        opacity="0.85"
      />
      {/* Radiating Big Bang burst rays */}
      <path
        d="M12 2.5V5.2M12 18.8V21.5M2.5 12H5.2M18.8 12H21.5M5.3 5.3L7.2 7.2M16.8 16.8L18.7 18.7M18.7 5.3L16.8 7.2M7.2 16.8L5.3 18.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Primordial luminous singularity core */}
      <circle cx="12" cy="12" r="2.4" fill="currentColor" />
    </svg>
  );
}
