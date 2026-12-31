export default function ParachuteIllustration() {
  return (
    <svg
      viewBox="0 0 400 420"
      fill="none"
      role="img"
      aria-label="Silver parachute carrying a supply crate"
      className="h-auto w-full max-w-[400px]"
    >
      <path
        d="M40 150 C40 70 110 24 200 24 C290 24 360 70 360 150 Q320 118 280 150 Q240 118 200 150 Q160 118 120 150 Q80 118 40 150 Z"
        className="fill-bone-dim stroke-soot"
        strokeWidth="2"
      />
      <path d="M200 24 L120 150 M200 24 L200 150 M200 24 L280 150" className="stroke-soot" strokeWidth="1.5" />
      <path
        d="M40 150 L190 330 M120 150 L195 330 M200 150 L200 330 M280 150 L205 330 M360 150 L210 330"
        className="stroke-bone-dim"
        strokeWidth="1.5"
      />
      <rect x="150" y="330" width="100" height="70" className="fill-bone stroke-soot" strokeWidth="2" />
      <path d="M150 365 H250 M200 330 V400" className="stroke-soot" strokeWidth="2" />
      <rect x="232" y="346" width="40" height="24" className="fill-ember" />
    </svg>
  )
}