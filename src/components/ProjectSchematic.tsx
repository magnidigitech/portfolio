interface ProjectSchematicProps {
  name: string;
}

export function ProjectSchematic({ name }: ProjectSchematicProps) {
  switch (name) {
    case "EaseLand":
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 w-full"
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="1"
            y="1"
            width="278"
            height="108"
            rx="10"
            fill="#f8f7f4"
            stroke="#e2dfd7"
          />
          {/* Subtle map grid */}
          <path
            d="M40 1V109M95 1V109M150 1V109M205 1V109M1 36H279M1 72H279"
            stroke="#e2dfd7"
            strokeWidth="0.75"
          />
          {/* Route / Boundary */}
          <path
            d="M28 84C68 78 96 42 140 48C184 54 208 26 248 32"
            stroke="#0f4c5c"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          {/* Clustered Markers */}
          <circle cx="76" cy="64" r="14" fill="#eef5f7" stroke="#0f4c5c" strokeWidth="1.25" />
          <text x="76" y="68" textAnchor="middle" fill="#0f4c5c" fontSize="9" fontFamily="monospace" fontWeight="600">
            12
          </text>
          <circle cx="152" cy="48" r="17" fill="#0f4c5c" />
          <text x="152" y="52" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="600">
            28
          </text>
          <circle cx="224" cy="34" r="11" fill="#eef5f7" stroke="#0f4c5c" strokeWidth="1.25" />
          <text x="224" y="37" textAnchor="middle" fill="#0f4c5c" fontSize="8.5" fontFamily="monospace" fontWeight="600">
            6
          </text>
          {/* CRM Pill */}
          <rect x="186" y="76" width="76" height="20" rx="10" fill="#ffffff" stroke="#c9c4b8" />
          <circle cx="198" cy="86" r="3" fill="#0f4c5c" />
          <rect x="206" y="84" width="44" height="4" rx="2" fill="#3d434c" />
        </svg>
      );

    case "RestoBird":
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 w-full"
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="1"
            y="1"
            width="278"
            height="108"
            rx="10"
            fill="#f8f7f4"
            stroke="#e2dfd7"
          />
          {/* Left sidebar */}
          <rect x="12" y="12" width="46" height="86" rx="6" fill="#0c0f14" />
          <rect x="20" y="22" width="30" height="4" rx="2" fill="#8fd3e3" />
          <rect x="20" y="34" width="24" height="3" rx="1.5" fill="#646b75" />
          <rect x="20" y="44" width="28" height="3" rx="1.5" fill="#646b75" />
          <rect x="20" y="54" width="20" height="3" rx="1.5" fill="#646b75" />
          {/* Multi-tenant cards */}
          <rect x="68" y="12" width="62" height="38" rx="6" fill="#ffffff" stroke="#e2dfd7" />
          <rect x="76" y="21" width="26" height="3" rx="1.5" fill="#646b75" />
          <rect x="76" y="30" width="38" height="8" rx="2" fill="#0f4c5c" />
          <rect x="138" y="12" width="62" height="38" rx="6" fill="#ffffff" stroke="#e2dfd7" />
          <rect x="146" y="21" width="30" height="3" rx="1.5" fill="#646b75" />
          <rect x="146" y="30" width="32" height="8" rx="2" fill="#0c0f14" />
          <rect x="208" y="12" width="60" height="38" rx="6" fill="#ffffff" stroke="#e2dfd7" />
          <rect x="216" y="21" width="24" height="3" rx="1.5" fill="#646b75" />
          <rect x="216" y="30" width="34" height="8" rx="2" fill="#bfd6dc" />
          {/* Workflow rows */}
          <rect x="68" y="58" width="200" height="40" rx="6" fill="#ffffff" stroke="#e2dfd7" />
          <rect x="78" y="68" width="70" height="4" rx="2" fill="#0c0f14" />
          <rect x="78" y="79" width="110" height="3" rx="1.5" fill="#c9c4b8" />
          <rect x="220" y="70" width="38" height="14" rx="7" fill="#eef5f7" stroke="#bfd6dc" />
        </svg>
      );

    case "Plot Mapper":
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 w-full"
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="1"
            y="1"
            width="278"
            height="108"
            rx="10"
            fill="#f8f7f4"
            stroke="#e2dfd7"
          />
          {/* SVG Plot Grid */}
          <rect x="16" y="16" width="52" height="34" rx="4" fill="#ffffff" stroke="#c9c4b8" />
          <rect x="74" y="16" width="52" height="34" rx="4" fill="#eef5f7" stroke="#0f4c5c" strokeWidth="1.5" />
          <rect x="132" y="16" width="52" height="34" rx="4" fill="#ffffff" stroke="#c9c4b8" />
          <rect x="190" y="16" width="74" height="34" rx="4" fill="#f1efe9" stroke="#c9c4b8" />
          <rect x="16" y="58" width="76" height="36" rx="4" fill="#0f4c5c" />
          <text x="54" y="79" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="monospace">
            PLOT 05
          </text>
          <rect x="98" y="58" width="56" height="36" rx="4" fill="#ffffff" stroke="#c9c4b8" />
          <rect x="160" y="58" width="48" height="36" rx="4" fill="#eef5f7" stroke="#0f4c5c" strokeWidth="1.25" />
          <rect x="214" y="58" width="50" height="36" rx="4" fill="#ffffff" stroke="#c9c4b8" />
        </svg>
      );

    case "Walkie Talkie":
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 w-full"
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="1"
            y="1"
            width="278"
            height="108"
            rx="10"
            fill="#0c0f14"
            stroke="#222834"
          />
          {/* Audio Waveform */}
          <rect x="34" y="46" width="4" height="18" rx="2" fill="#646b75" />
          <rect x="44" y="36" width="4" height="38" rx="2" fill="#8fd3e3" />
          <rect x="54" y="26" width="4" height="58" rx="2" fill="#8fd3e3" />
          <rect x="64" y="40" width="4" height="30" rx="2" fill="#0f4c5c" />
          <rect x="74" y="30" width="4" height="50" rx="2" fill="#8fd3e3" />
          <rect x="84" y="20" width="4" height="70" rx="2" fill="#5eead4" />
          <rect x="94" y="34" width="4" height="42" rx="2" fill="#8fd3e3" />
          <rect x="104" y="44" width="4" height="22" rx="2" fill="#646b75" />
          {/* Push-to-Talk Node */}
          <circle cx="176" cy="55" r="24" fill="#141922" stroke="#5eead4" strokeWidth="1.5" />
          <circle cx="176" cy="55" r="14" fill="#0f4c5c" />
          <circle cx="176" cy="55" r="5" fill="#5eead4" />
          {/* Channel indicator */}
          <rect x="214" y="36" width="46" height="38" rx="6" fill="#141922" stroke="#2a3140" />
          <circle cx="226" cy="48" r="3" fill="#5eead4" />
          <rect x="234" y="46" width="18" height="4" rx="2" fill="#f8f7f4" />
          <rect x="224" y="58" width="26" height="3" rx="1.5" fill="#646b75" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 w-full"
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="1"
            y="1"
            width="278"
            height="108"
            rx="10"
            fill="#f8f7f4"
            stroke="#e2dfd7"
          />
          {/* Check-in status flow */}
          <rect x="22" y="38" width="60" height="34" rx="8" fill="#ffffff" stroke="#c9c4b8" />
          <rect x="32" y="49" width="40" height="4" rx="2" fill="#3d434c" />
          <rect x="32" y="57" width="26" height="3" rx="1.5" fill="#646b75" />
          <path d="M84 55H106" stroke="#0f4c5c" strokeWidth="1.5" />
          <rect x="108" y="38" width="64" height="34" rx="8" fill="#eef5f7" stroke="#0f4c5c" strokeWidth="1.5" />
          <circle cx="122" cy="55" r="5" fill="#0f4c5c" />
          <rect x="132" y="53" width="30" height="4" rx="2" fill="#0f4c5c" />
          <path d="M174 55H196" stroke="#0f4c5c" strokeWidth="1.5" />
          <rect x="198" y="38" width="60" height="34" rx="8" fill="#0c0f14" />
          <rect x="208" y="49" width="40" height="4" rx="2" fill="#5eead4" />
          <rect x="208" y="57" width="28" height="3" rx="1.5" fill="#9aa3af" />
        </svg>
      );
  }
}
