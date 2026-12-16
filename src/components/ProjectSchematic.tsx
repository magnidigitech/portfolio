interface ProjectSchematicProps {
  name: string;
}

export function ProjectSchematic({ name }: ProjectSchematicProps) {
  switch (name) {
    case "EaseLand":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#f6f5f1" stroke="#e8e7e3" />
          <path d="M40 1V109M95 1V109M150 1V109M205 1V109M1 36H279M1 72H279" stroke="#e8e7e3" strokeWidth="0.75" />
          <path d="M28 84C68 78 96 42 140 48C184 54 208 26 248 32" stroke="#1e3a5f" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="76" cy="64" r="14" fill="#edf2f7" stroke="#1e3a5f" strokeWidth="1.25" />
          <text x="76" y="68" textAnchor="middle" fill="#1e3a5f" fontSize="9" fontFamily="monospace" fontWeight="600">12</text>
          <circle cx="152" cy="48" r="17" fill="#1e3a5f" />
          <text x="152" y="52" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="600">28</text>
          <circle cx="224" cy="34" r="11" fill="#edf2f7" stroke="#1e3a5f" strokeWidth="1.25" />
          <text x="224" y="37" textAnchor="middle" fill="#1e3a5f" fontSize="8.5" fontFamily="monospace" fontWeight="600">6</text>
          <rect x="186" y="76" width="76" height="20" rx="10" fill="#ffffff" stroke="#d0cec7" />
          <circle cx="198" cy="86" r="3" fill="#1e3a5f" />
          <rect x="206" y="84" width="44" height="4" rx="2" fill="#202020" />
        </svg>
      );

    case "RestoBird":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#f6f5f1" stroke="#e8e7e3" />
          <rect x="12" y="12" width="46" height="86" rx="6" fill="#202020" />
          <rect x="20" y="22" width="30" height="4" rx="2" fill="#93b4d8" />
          <rect x="20" y="34" width="24" height="3" rx="1.5" fill="#616161" />
          <rect x="20" y="44" width="28" height="3" rx="1.5" fill="#616161" />
          <rect x="20" y="54" width="20" height="3" rx="1.5" fill="#616161" />
          <rect x="68" y="12" width="62" height="38" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="76" y="21" width="26" height="3" rx="1.5" fill="#616161" />
          <rect x="76" y="30" width="38" height="8" rx="2" fill="#1e3a5f" />
          <rect x="138" y="12" width="62" height="38" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="146" y="21" width="30" height="3" rx="1.5" fill="#616161" />
          <rect x="146" y="30" width="32" height="8" rx="2" fill="#202020" />
          <rect x="208" y="12" width="60" height="38" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="216" y="21" width="24" height="3" rx="1.5" fill="#616161" />
          <rect x="216" y="30" width="34" height="8" rx="2" fill="#c5d3e3" />
          <rect x="68" y="58" width="200" height="40" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="78" y="68" width="70" height="4" rx="2" fill="#202020" />
          <rect x="78" y="79" width="110" height="3" rx="1.5" fill="#d0cec7" />
          <rect x="220" y="70" width="38" height="14" rx="7" fill="#edf2f7" stroke="#c5d3e3" />
        </svg>
      );

    case "Plot Mapper":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#f6f5f1" stroke="#e8e7e3" />
          <rect x="16" y="16" width="52" height="34" rx="4" fill="#ffffff" stroke="#d0cec7" />
          <rect x="74" y="16" width="52" height="34" rx="4" fill="#edf2f7" stroke="#1e3a5f" strokeWidth="1.5" />
          <rect x="132" y="16" width="52" height="34" rx="4" fill="#ffffff" stroke="#d0cec7" />
          <rect x="190" y="16" width="74" height="34" rx="4" fill="#efede7" stroke="#d0cec7" />
          <rect x="16" y="58" width="76" height="36" rx="4" fill="#1e3a5f" />
          <text x="54" y="79" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="monospace">PLOT 05</text>
          <rect x="98" y="58" width="56" height="36" rx="4" fill="#ffffff" stroke="#d0cec7" />
          <rect x="160" y="58" width="48" height="36" rx="4" fill="#edf2f7" stroke="#1e3a5f" strokeWidth="1.25" />
          <rect x="214" y="58" width="50" height="36" rx="4" fill="#ffffff" stroke="#d0cec7" />
        </svg>
      );

    case "Walkie Talkie":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#202020" stroke="#303030" />
          <rect x="34" y="46" width="4" height="18" rx="2" fill="#616161" />
          <rect x="44" y="36" width="4" height="38" rx="2" fill="#93b4d8" />
          <rect x="54" y="26" width="4" height="58" rx="2" fill="#93b4d8" />
          <rect x="64" y="40" width="4" height="30" rx="2" fill="#1e3a5f" />
          <rect x="74" y="30" width="4" height="50" rx="2" fill="#93b4d8" />
          <rect x="84" y="20" width="4" height="70" rx="2" fill="#1e3a5f" />
          <rect x="94" y="34" width="4" height="42" rx="2" fill="#93b4d8" />
          <rect x="104" y="44" width="4" height="22" rx="2" fill="#616161" />
          <circle cx="176" cy="55" r="24" fill="#2a2a2a" stroke="#1e3a5f" strokeWidth="1.5" />
          <circle cx="176" cy="55" r="14" fill="#1e3a5f" />
          <circle cx="176" cy="55" r="5" fill="#ffffff" />
          <rect x="214" y="36" width="46" height="38" rx="6" fill="#2a2a2a" stroke="#3a3a3a" />
          <circle cx="226" cy="48" r="3" fill="#1e3a5f" />
          <rect x="234" y="46" width="18" height="4" rx="2" fill="#f6f5f1" />
          <rect x="224" y="58" width="26" height="3" rx="1.5" fill="#616161" />
        </svg>
      );

    case "Education fair":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#f6f5f1" stroke="#e8e7e3" />
          <rect x="22" y="38" width="60" height="34" rx="8" fill="#ffffff" stroke="#d0cec7" />
          <rect x="32" y="49" width="40" height="4" rx="2" fill="#404040" />
          <rect x="32" y="57" width="26" height="3" rx="1.5" fill="#616161" />
          <path d="M84 55H106" stroke="#1e3a5f" strokeWidth="1.5" />
          <rect x="108" y="38" width="64" height="34" rx="8" fill="#edf2f7" stroke="#1e3a5f" strokeWidth="1.5" />
          <circle cx="122" cy="55" r="5" fill="#1e3a5f" />
          <rect x="132" y="53" width="30" height="4" rx="2" fill="#1e3a5f" />
          <path d="M174 55H196" stroke="#1e3a5f" strokeWidth="1.5" />
          <rect x="198" y="38" width="60" height="34" rx="8" fill="#202020" />
          <rect x="208" y="49" width="40" height="4" rx="2" fill="#93b4d8" />
          <rect x="208" y="57" width="28" height="3" rx="1.5" fill="#a3a3a3" />
        </svg>
      );

    case "St. Ann’s College for Women":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#f6f5f1" stroke="#e8e7e3" />
          <rect x="14" y="14" width="252" height="18" rx="4" fill="#ffffff" stroke="#e8e7e3" />
          <circle cx="25" cy="23" r="3" fill="#1e3a5f" />
          <rect x="34" y="21" width="52" height="4" rx="2" fill="#202020" />
          <rect x="210" y="20" width="46" height="6" rx="3" fill="#edf2f7" />
          <rect x="14" y="40" width="152" height="56" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="24" y="52" width="90" height="6" rx="2" fill="#202020" />
          <rect x="24" y="64" width="124" height="4" rx="2" fill="#d0cec7" />
          <rect x="24" y="74" width="60" height="12" rx="6" fill="#1e3a5f" />
          <rect x="174" y="40" width="92" height="56" rx="6" fill="#202020" />
          <rect x="184" y="52" width="48" height="4" rx="2" fill="#93b4d8" />
          <rect x="184" y="64" width="72" height="3" rx="1.5" fill="#616161" />
          <rect x="184" y="74" width="56" height="3" rx="1.5" fill="#616161" />
        </svg>
      );

    case "Chalapathi Institute of Pharmaceutical Sciences":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#f6f5f1" stroke="#e8e7e3" />
          <rect x="14" y="14" width="252" height="34" rx="6" fill="#202020" />
          <rect x="26" y="25" width="108" height="5" rx="2" fill="#f6f5f1" />
          <rect x="26" y="34" width="68" height="3" rx="1.5" fill="#93b4d8" />
          <rect x="14" y="56" width="78" height="40" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="24" y="67" width="38" height="4" rx="2" fill="#1e3a5f" />
          <rect x="24" y="77" width="56" height="3" rx="1.5" fill="#d0cec7" />
          <rect x="101" y="56" width="78" height="40" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="111" y="67" width="42" height="4" rx="2" fill="#202020" />
          <rect x="111" y="77" width="54" height="3" rx="1.5" fill="#d0cec7" />
          <rect x="188" y="56" width="78" height="40" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="198" y="67" width="36" height="4" rx="2" fill="#202020" />
          <rect x="198" y="77" width="58" height="3" rx="1.5" fill="#d0cec7" />
        </svg>
      );

    case "My Kirana Store":
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#f6f5f1" stroke="#e8e7e3" />
          <rect x="14" y="14" width="56" height="82" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="22" y="24" width="36" height="4" rx="2" fill="#1e3a5f" />
          <rect x="22" y="36" width="40" height="3" rx="1.5" fill="#d0cec7" />
          <rect x="22" y="46" width="32" height="3" rx="1.5" fill="#d0cec7" />
          <rect x="22" y="56" width="38" height="3" rx="1.5" fill="#d0cec7" />
          <rect x="78" y="14" width="88" height="38" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="86" y="24" width="44" height="4" rx="2" fill="#202020" />
          <rect x="86" y="34" width="28" height="8" rx="4" fill="#edf2f7" />
          <rect x="174" y="14" width="92" height="38" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="182" y="24" width="48" height="4" rx="2" fill="#202020" />
          <rect x="182" y="34" width="28" height="8" rx="4" fill="#1e3a5f" />
          <rect x="78" y="58" width="188" height="38" rx="6" fill="#ffffff" stroke="#e8e7e3" />
          <rect x="88" y="70" width="80" height="4" rx="2" fill="#202020" />
          <rect x="88" y="80" width="110" height="3" rx="1.5" fill="#d0cec7" />
          <rect x="214" y="69" width="42" height="16" rx="8" fill="#202020" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 280 110" className="h-24 w-full" aria-hidden="true" fill="none">
          <rect x="1" y="1" width="278" height="108" rx="10" fill="#202020" stroke="#303030" />
          <rect x="18" y="18" width="144" height="74" rx="6" fill="#2a2a2a" stroke="#3a3a3a" />
          <rect x="28" y="30" width="84" height="5" rx="2" fill="#f6f5f1" />
          <rect x="28" y="42" width="112" height="3" rx="1.5" fill="#a3a3a3" />
          <rect x="28" y="51" width="96" height="3" rx="1.5" fill="#a3a3a3" />
          <rect x="28" y="64" width="62" height="14" rx="7" fill="#1e3a5f" />
          <rect x="172" y="18" width="90" height="74" rx="6" fill="#2a2a2a" stroke="#3a3a3a" />
          <circle cx="217" cy="45" r="14" fill="#1e3a5f" />
          <rect x="190" y="68" width="54" height="4" rx="2" fill="#f6f5f1" />
        </svg>
      );
  }
}
