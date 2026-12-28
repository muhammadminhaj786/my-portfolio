// Small drawn covers for projects that have no public screenshot.

export function LatinumArt() {
  return (
    <svg aria-hidden viewBox="0 0 240 220" className="block h-auto w-[70%] max-w-[240px]">
      <rect x="60" y="10" width="120" height="230" rx="20" fill="#F6F7F2" stroke="#E8ECE4" strokeWidth="3" />
      <rect x="98" y="20" width="44" height="7" rx="3.5" fill="#C5CEC7" />
      <rect x="72" y="40" width="96" height="58" rx="10" fill="#2A45C4" />
      <rect x="82" y="54" width="40" height="6" rx="3" fill="#8FA2F0" />
      <rect x="82" y="68" width="62" height="12" rx="6" fill="#F6F7F2" />
      <g fill="#E8ECE4">
        <rect x="72" y="110" width="96" height="24" rx="6" />
        <rect x="72" y="140" width="96" height="24" rx="6" />
        <rect x="72" y="170" width="96" height="24" rx="6" />
      </g>
      <g fill="#F0A31B">
        <circle cx="86" cy="122" r="7" />
        <circle cx="86" cy="152" r="7" />
        <circle cx="86" cy="182" r="7" />
      </g>
      <g className="bob">
        <circle cx="196" cy="70" r="24" fill="#F0A31B" />
        <circle cx="196" cy="70" r="13" fill="none" stroke="#14201A" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function ChatArt() {
  return (
    <svg aria-hidden viewBox="0 0 200 140" className="block h-[80%] w-auto">
      <rect x="24" y="22" width="104" height="34" rx="17" fill="#F6F7F2" stroke="#14201A" strokeWidth="3" />
      <rect x="40" y="35" width="64" height="8" rx="4" fill="#A9B5AC" />
      <rect x="70" y="70" width="108" height="34" rx="17" fill="#14201A" />
      <rect x="86" y="83" width="72" height="8" rx="4" fill="#F0A31B" />
      <rect x="24" y="112" width="78" height="22" rx="11" fill="#F6F7F2" stroke="#14201A" strokeWidth="3" />
      <g className="bob">
        <circle cx="170" cy="30" r="14" fill="#2A45C4" />
        <path d="M164 34 h12 l-2 -3 v-5 a4 4 0 0 0 -8 0 v5 Z" fill="#F6F7F2" />
      </g>
    </svg>
  );
}

export function CartArt() {
  return (
    <svg aria-hidden viewBox="0 0 200 140" className="block h-[78%] w-auto">
      <path d="M30 30 h20 l16 62 h78 l14 -46 H58" fill="none" stroke="#14201A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="78" cy="112" r="9" fill="#14201A" />
      <circle cx="134" cy="112" r="9" fill="#14201A" />
      <g className="bob">
        <rect x="82" y="16" width="34" height="38" rx="4" fill="#2A45C4" />
        <rect x="122" y="26" width="28" height="28" rx="4" fill="#F6F7F2" stroke="#14201A" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function RepoGrid() {
  const cells: [number, number, string][] = [];
  for (let c = 0; c < 13; c++)
    for (let r = 0; r < 5; r++) {
      const n = (c * 7 + r * 3) % 9;
      const fill = n < 3 ? "rgba(246,247,242,0.18)" : n < 6 ? "#8FA2F0" : n < 8 ? "#F0A31B" : "#F6F7F2";
      cells.push([c * 20, r * 20, fill]);
    }
  return (
    <svg aria-hidden viewBox="0 0 256 96" className="block h-auto w-full max-w-[300px] flex-[0_1_300px]">
      {cells.map(([x, y, f]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="16" height="16" rx="3" fill={f} />
      ))}
    </svg>
  );
}
