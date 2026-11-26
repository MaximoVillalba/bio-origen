import React from "react";

export function TreeLogo({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="50" cy="43" r="36" opacity=".55" />
        <path d="M50 85V28M50 59Q25 45 25 24M50 54Q75 42 76 23M50 44Q37 36 36 17M50 43Q63 33 64 15M50 67Q29 58 15 40M50 67Q72 58 85 40M50 77Q36 88 23 88M50 77Q65 88 77 88M50 81L41 94M50 81L59 94" />
        <path
          d="M25 35Q13 30 17 21Q25 22 25 35ZM36 28Q27 16 33 10Q42 16 36 28ZM64 27Q59 15 69 9Q76 17 64 27ZM76 35Q76 23 85 21Q89 29 76 35ZM50 31Q40 19 50 9Q60 19 50 31ZM17 49Q5 44 9 36Q20 36 17 49ZM83 49Q81 36 92 36Q96 44 83 49Z"
          fill="currentColor"
          opacity=".66"
        />
      </g>
    </svg>
  );
}

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 540 470"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
    >
      <rect width="540" height="470" fill="#e5e7d8" />
      <circle cx="350" cy="112" r="72" fill="#e7d4a4" />
      <path d="M0 260Q120 105 270 241Q390 110 540 233V470H0Z" fill="#c8cdb4" />
      <path d="M0 332Q150 230 303 315Q439 221 540 305V470H0Z" fill="#a8b394" />
      <path d="M0 408Q145 339 300 394Q440 346 540 390V470H0Z" fill="#8e9b79" />
      <g transform="translate(80, 92)">
        <path
          d="M69 312C90 276 97 230 105 184C113 140 129 95 174 73L189 29L211 66L246 34L249 82C271 101 289 139 311 169L336 202Q344 218 328 230L304 241Q286 244 275 232L249 210Q229 201 213 178C204 229 223 279 258 312Z"
          fill="#66785d"
        />
        <path
          d="M106 184Q102 96 174 73L189 29L196 72Q154 101 142 168Q130 249 107 312H69Q90 276 106 184Z"
          fill="#435943"
        />
        <path d="M250 116Q271 115 278 132Q260 141 250 116Z" fill="#faf3df" />
        <circle cx="268" cy="127" r="4" fill="#384a35" />
      </g>
    </svg>
  );
}

export function FiguresIllustration({ withHorse = false }: { withHorse?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 190"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
    >
      <rect width="400" height="190" fill={withHorse ? "#dce3d3" : "#e8dfca"} />
      <circle cx="325" cy="35" r="45" fill={withHorse ? "#e9d8a9" : "#f5eddb"} />
      {withHorse && (
        <path d="M0 126Q130 55 220 115Q330 45 400 110V190H0Z" fill="#b4c1a4" />
      )}
      <g stroke="#9a8051" strokeWidth="1.5" transform={withHorse ? "translate(0,25) scale(0.65)" : ""}>
        <g fill="#d0b582">
          <circle cx="110" cy="52" r="18" />
          <path d="M91 83Q110 67 129 83L142 158H78Z" />
        </g>
        <g fill="#b1bc9f">
          <circle cx="198" cy="41" r="21" />
          <path d="M177 76Q198 62 219 76L235 158H161Z" />
        </g>
        <g fill="#c5a5bd">
          <circle cx="282" cy="70" r="15" />
          <path d="M268 95Q282 84 296 95L306 158H258Z" />
        </g>
      </g>
    </svg>
  );
}
