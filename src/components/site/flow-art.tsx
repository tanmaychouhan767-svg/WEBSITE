export function FlowArt({ consultation = false }: { consultation?: boolean }) {
  const id = consultation ? "consultation" : "hero";
  return (
    <svg className={`flow-art flow-${id}`} viewBox="0 0 720 450" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`flow-${id}`} x1="20" y1="420" x2="650" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#315A46" stopOpacity=".25" />
          <stop offset=".53" stopColor="#a5bd9a" stopOpacity=".9" />
          <stop offset="1" stopColor="#e3efbc" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <g stroke={`url(#flow-${id})`}>
        {Array.from({ length: consultation ? 9 : 15 }, (_, index) => (
          <path key={index} className="flow-line" d={consultation
            ? `M${-30 + index * 15} 425 C${390 + index * 15} 410 ${140 + index * 26} 50 ${710 - index * 9} ${50 + index * 26}`
            : `M${20 + index * 12} 452 C${135 + index * 14} ${378 - index * 9} ${259 + index * 22} 480 ${341 + index * 15} 277 S${495 - index * 10} ${62 + index * 15} ${716 - index * 7} ${-18 + index * 13}`}
            pathLength="1" />
        ))}
      </g>
    </svg>
  );
}
