import type { StimulusVisualKind } from "@/data/stimuli";

type StimulusVisualProps = {
  kind: StimulusVisualKind;
  id: string;
  featured?: boolean;
};

function Brain() {
  return (
    <g>
      <path
        d="M65 137c-20-37 6-79 44-79 8-24 47-29 64-9 20-20 60-9 62 18 34-2 58 28 48 61 24 21 8 64-25 66-12 29-51 34-74 13-22 22-62 16-74-11-34 7-66-22-45-59Z"
        fill="currentColor"
      />
      <g fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8">
        <path d="M111 67c19 14 20 35 4 51 22-4 42 9 48 27" />
        <path d="M172 50c-13 21-7 43 15 54-17 11-20 33-7 52" />
        <path d="M228 72c-19 8-31 22-31 41 0 20 13 34 33 37" />
        <path d="M91 130c24-4 41 5 51 26-18 3-28 15-31 35" />
        <path d="M229 150c18 0 35 12 42 30" />
        <path d="M86 100c16 7 32 8 48 1" />
      </g>
      <path d="M64 214h230" stroke="currentColor" strokeWidth="7" />
    </g>
  );
}

function PillBottle() {
  const pills = [
    [77, 171, 17],
    [105, 188, 13],
    [130, 169, 15],
    [154, 194, 18],
    [180, 176, 14],
    [205, 202, 13]
  ];

  return (
    <g>
      <g transform="rotate(-18 201 108)">
        <rect x="149" y="37" width="89" height="28" rx="8" fill="currentColor" />
        <rect x="138" y="61" width="111" height="112" rx="14" fill="currentColor" />
        <rect x="151" y="85" width="84" height="43" fill="#000" />
        <path d="M158 104h68M162 119h44" stroke="currentColor" strokeWidth="7" />
        <circle cx="219" cy="150" r="17" fill="#000" />
        <path d="M205 150h28" stroke="currentColor" strokeWidth="6" />
      </g>
      {pills.map(([cx, cy, r], index) => (
        <g key={`${cx}-${cy}-${r}`} transform={`rotate(${index % 2 ? -18 : 16} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx={r + 8} ry={r} fill="currentColor" />
          <path d={`M${cx - r} ${cy}h${r * 2}`} stroke="#000" strokeWidth="4" />
        </g>
      ))}
      <path d="M51 223c65-10 135-5 234 9" stroke="currentColor" strokeWidth="6" />
    </g>
  );
}

function KissBanana() {
  const kisses = [
    [127, 150, -18],
    [178, 166, 10],
    [235, 132, -12]
  ];

  return (
    <g>
      <path
        d="M42 146c78 73 211 75 289-28-83 43-177 45-260 5-8 8-18 17-29 23Z"
        fill="currentColor"
      />
      <path
        d="M75 120c82 41 176 38 255-3"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeWidth="9"
      />
      <path d="M39 146c-13 8-15 23-2 31 16-9 22-20 15-35Z" fill="currentColor" />
      <path d="M320 117c14-21 26-29 38-25 4 17-4 29-25 38Z" fill="currentColor" />
      {kisses.map(([x, y, rotate]) => (
        <g key={`${x}-${y}`} transform={`rotate(${rotate} ${x} ${y})`}>
          <ellipse cx={x - 10} cy={y - 5} rx="18" ry="8" fill="#000" />
          <ellipse cx={x + 10} cy={y - 5} rx="18" ry="8" fill="#000" />
          <ellipse cx={x - 11} cy={y + 8} rx="16" ry="7" fill="#000" />
          <ellipse cx={x + 10} cy={y + 8} rx="16" ry="7" fill="#000" />
          <path d={`M${x - 22} ${y + 1}c12 7 32 7 44 0`} stroke="currentColor" strokeWidth="4" />
        </g>
      ))}
      <path d="M52 211c70 18 172 20 269-13" stroke="currentColor" strokeWidth="6" />
    </g>
  );
}

function IntimateContact() {
  const pulseDots = [
    [72, 64, 3],
    [96, 48, 4],
    [264, 48, 4],
    [288, 64, 3],
    [138, 188, 3],
    [222, 188, 3]
  ];

  return (
    <g>
      <path
        d="M50 231c-20-55-14-112 13-154 20-31 52-52 88-59 29 22 41 52 33 88-4 17 5 25 30 30-20 10-34 18-43 32-18 28-52 51-121 63Z"
        fill="currentColor"
      />
      <path
        d="M310 231c20-55 14-112-13-154-20-31-52-52-88-59-29 22-41 52-33 88 4 17-5 25-30 30 20 10 34 18 43 32 18 28 52 51 121 63Z"
        fill="currentColor"
      />
      <g fill="#000" stroke="#000" strokeLinecap="round" strokeLinejoin="round">
        <path d="M128 77c14-12 31-14 49-5-10 14-25 20-45 18Z" />
        <path d="M232 77c-14-12-31-14-49-5 10 14 25 20 45 18Z" />
        <path d="M141 124c13-10 27-11 42-3-13 9-27 12-43 7Z" />
        <path d="M219 124c-13-10-27-11-42-3 13 9 27 12 43 7Z" />
        <path d="M139 150c17-17 34-17 41-3 7-14 24-14 41 3-18 18-64 18-82 0Z" />
        <path d="M122 100c9 13 9 25 0 36M238 100c-9 13-9 25 0 36" fill="none" strokeWidth="7" />
      </g>
      <path
        d="M67 155c30-16 58-20 84-12M293 155c-30-16-58-20-84-12"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeWidth="7"
      />
      <path
        d="M58 119h49l13 18 17-53 27 91 23-63 23 38 14-22h78"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="7"
      />
      <path
        d="M145 151c18 24 52 24 70 0M151 164c19 17 39 17 58 0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="6"
      />
      <path
        d="M180 90l8 25 27-8-19 20 20 19-28-7-8 27-8-27-28 7 20-19-19-20 27 8Z"
        fill="currentColor"
      />
      <circle cx="180" cy="128" r="9" fill="#000" />
      <path
        d="M113 221c28-28 48-53 60-75M247 221c-28-28-48-53-60-75"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="5"
      />
      {pulseDots.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="currentColor" />
      ))}
      <path d="M45 232c48-12 91-13 130-2 43 12 90 10 140-7" stroke="currentColor" strokeWidth="6" />
    </g>
  );
}

function Cigarette() {
  return (
    <g>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="7">
        <path d="M102 92c-27-21-9-45 10-60" />
        <path d="M159 85c-24-25 19-40 0-67" />
        <path d="M221 96c-19-24 5-39 20-55" />
      </g>
      <g transform="rotate(-17 188 160)">
        <rect x="73" y="132" width="224" height="37" rx="18" fill="currentColor" />
        <rect x="245" y="132" width="52" height="37" rx="18" fill="#000" stroke="currentColor" strokeWidth="5" />
        <path d="M92 150h133" stroke="#000" strokeWidth="7" />
        <path d="M260 150h19" stroke="currentColor" strokeWidth="7" />
      </g>
      <path d="M54 220h256" stroke="currentColor" strokeWidth="6" />
    </g>
  );
}

function Runner() {
  return (
    <g>
      <path
        d="M57 170c43 9 80 5 111-12l55-31c15 21 42 35 83 42 8 25-9 43-35 42H78c-20 0-30-19-21-41Z"
        fill="currentColor"
      />
      <g fill="none" stroke="#000" strokeLinecap="round" strokeWidth="8">
        <path d="M91 171c37 3 69-2 96-16" />
        <path d="M132 153l-8-28M163 143l-8-29M194 128l-7-28" />
        <path d="M73 197h199" />
      </g>
      <path
        d="M47 86h54l15 31 27-77 31 106 27-63h109"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="9"
      />
    </g>
  );
}

function SugarCubes() {
  const cubes = [
    [75, 128],
    [137, 101],
    [159, 160],
    [222, 132]
  ];

  return (
    <g>
      {cubes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x} ${y}l38-19 39 19-38 21Z`} fill="currentColor" />
          <path d={`M${x} ${y}l39 21v44l-39-22Z`} fill="currentColor" opacity="0.78" />
          <path d={`M${x + 77} ${y}l-38 21v44l38-22Z`} fill="currentColor" opacity="0.58" />
          <path d={`M${x} ${y}l38-19 39 19-38 21Zm0 0 39 21v44m38-65-38 21`} fill="none" stroke="#000" strokeWidth="5" />
        </g>
      ))}
      <path d="M55 222c79-17 168-13 257 2" stroke="currentColor" strokeWidth="6" />
    </g>
  );
}

function Phone() {
  return (
    <g>
      <rect x="108" y="31" width="137" height="208" rx="22" fill="currentColor" />
      <rect x="121" y="55" width="111" height="157" rx="8" fill="#000" />
      <path d="M143 84h68M143 110h44M143 137h75M143 164h55" stroke="currentColor" strokeWidth="8" />
      <circle cx="225" cy="70" r="29" fill="currentColor" />
      <path d="M214 70h22M225 59v22" stroke="#000" strokeWidth="7" />
      <circle cx="106" cy="137" r="21" fill="currentColor" />
      <circle cx="253" cy="155" r="17" fill="currentColor" />
      <path d="M84 219h184" stroke="currentColor" strokeWidth="6" />
    </g>
  );
}

function SlotMachine() {
  return (
    <g>
      <rect x="57" y="55" width="230" height="151" rx="10" fill="currentColor" />
      <rect x="74" y="82" width="59" height="82" fill="#000" />
      <rect x="143" y="82" width="59" height="82" fill="#000" />
      <rect x="212" y="82" width="59" height="82" fill="#000" />
      <g stroke="currentColor" strokeLinecap="round" strokeWidth="8">
        <path d="M94 106v38M87 114h23" />
        <path d="M163 105l18 39M185 105l-22 39" />
        <path d="M241 102c-17 16-22 29-23 42h31" fill="none" />
      </g>
      <path d="M287 93h31v72h-31" fill="none" stroke="currentColor" strokeWidth="10" />
      <circle cx="319" cy="84" r="16" fill="currentColor" />
      <path d="M83 189h175" stroke="#000" strokeWidth="8" />
      <path d="M55 226h246" stroke="currentColor" strokeWidth="6" />
    </g>
  );
}

function Trophy() {
  return (
    <g>
      <path d="M119 51h114v55c0 48-28 75-57 75s-57-27-57-75Z" fill="currentColor" />
      <path d="M119 74H72c0 43 21 67 53 72M233 74h47c0 43-21 67-53 72" fill="none" stroke="currentColor" strokeWidth="13" />
      <path d="M176 181v32M125 226h102M147 211h58" stroke="currentColor" strokeWidth="13" />
      <path d="M151 85h50M144 109h64M156 133h39" stroke="#000" strokeLinecap="round" strokeWidth="8" />
    </g>
  );
}

function SparkEye() {
  return (
    <g>
      <path
        d="M32 133c42-57 91-85 145-85 55 0 105 28 149 85-43 55-93 82-149 82-55 0-104-27-145-82Z"
        fill="currentColor"
      />
      <circle cx="177" cy="133" r="52" fill="#000" />
      <circle cx="177" cy="133" r="22" fill="currentColor" />
      <path
        d="M270 28l11 42 43-13-31 31 32 30-43-10-10 42-12-42-43 12 31-31-31-31 43 12Z"
        fill="currentColor"
      />
      <path d="M74 133c58-23 126-23 205 0" stroke="#000" strokeWidth="9" />
    </g>
  );
}

function renderVisual(kind: StimulusVisualKind) {
  switch (kind) {
    case "brain":
      return <Brain />;
    case "pill-bottle":
      return <PillBottle />;
    case "kiss-banana":
      return <KissBanana />;
    case "intimate-contact":
      return <IntimateContact />;
    case "cigarette":
      return <Cigarette />;
    case "runner":
      return <Runner />;
    case "sugar-cubes":
      return <SugarCubes />;
    case "phone":
      return <Phone />;
    case "slot-machine":
      return <SlotMachine />;
    case "trophy":
      return <Trophy />;
    case "spark-eye":
      return <SparkEye />;
  }
}

export default function StimulusVisual({ kind, id, featured = false }: StimulusVisualProps) {
  const filterId = `${id}-rough-print`;

  return (
    <div className={`specimen-visual ${featured ? "specimen-visual-featured" : ""}`}>
      <svg
        aria-hidden="true"
        className="specimen-svg"
        viewBox="0 0 360 260"
        role="img"
        focusable="false"
      >
        <defs>
          <filter id={filterId} x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="9" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <rect x="0" y="0" width="360" height="260" fill="#000" />
        <g className="specimen-art" filter={`url(#${filterId})`}>
          {renderVisual(kind)}
        </g>
      </svg>
    </div>
  );
}
