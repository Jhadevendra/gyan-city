/** Original illustrations used until real photos are supplied (see `photos` in the data file). */
type Scene = 'hall' | 'city' | 'crowd' | 'lake' | 'banquet';

const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Audience({ rows, top, tint }: { rows: number; top: number; tint: string }) {
  return (
    <>
      {range(rows).map((r) => {
        const s = 0.55 + r * 0.19;
        const y = top + r * r * 5 + r * 34;
        return (
          <g key={r} fill={r % 2 ? '#0c1630' : '#19294d'}>
            {range(Math.ceil(1600 / (44 * s))).map((i) => {
              const x = i * 44 * s + rnd(r * 100 + i) * 14;
              const dy = rnd(r * 57 + i) * 10;
              return (
                <g key={i} transform={`translate(${x} ${y + dy}) scale(${s})`}>
                  <circle r="13" /><path d="M-24 46q2-31 24-31t24 31z" />
                  {rnd(i + r * 7) > 0.82 && <circle cy="-4" r="13" fill="none" stroke={tint} strokeOpacity=".45" strokeWidth="2" />}
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}

function Screen({ x, y, w, h, skew = 0 }: { x: number; y: number; w: number; h: number; skew?: number }) {
  return (
    <g transform={`translate(${x} ${y}) skewY(${skew})`}>
      <rect width={w} height={h} rx="6" fill="#0d2248" stroke="#3b82f6" strokeOpacity=".6" />
      <text x={w / 2} y={h * 0.56} textAnchor="middle" fill="#dbeafe" fontFamily="'Barlow Condensed', Impact, sans-serif" fontWeight="700" fontSize={w * 0.2}>ICGCET</text>
      <text x={w / 2} y={h * 0.78} textAnchor="middle" fill="#93c5fd" fontSize={w * 0.05} letterSpacing="3">KATHMANDU 2027</text>
    </g>
  );
}

function Hall({ sides }: { sides: boolean }) {
  return (
    <>
      <rect width="1600" height="900" fill="#071027" />
      <ellipse cx="800" cy="420" rx="620" ry="340" fill="#14336b" opacity=".55" />
      {range(9).map((i) => <path key={i} d={`M${120 + i * 170} 0L${20 + i * 190} 620h120z`} fill="#3b82f6" opacity=".06" />)}
      {range(90).map((i) => <circle key={i} cx={rnd(i) * 1600} cy={rnd(i + 200) * 260} r={1 + rnd(i + 400) * 3} fill="#dbeafe" opacity={0.25 + rnd(i + 5) * 0.6} />)}
      {sides ? <><Screen x={70} y={300} w={360} h={210} skew={5} /><Screen x={1170} y={332} w={360} h={210} skew={-5} /></> : <Screen x={520} y={170} w={560} h={300} />}
      {!sides && (
        <>
          <rect x="430" y="520" width="740" height="26" fill="#1e3a6e" />
          <g transform="translate(800 478)" fill="#050a16"><circle r="11" cy="-34" /><path d="M-15 46l4-64h22l4 64z" /></g>
        </>
      )}
      <Audience rows={7} top={575} tint="#60a5fa" />
    </>
  );
}

function City() {
  return (
    <>
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb8e8" /><stop offset="1" stopColor="#ffe9cc" /></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <circle cx="1280" cy="170" r="60" fill="#fff4d6" />
      <path d="M0 470L150 330 250 390 430 180 560 320 660 270 820 430 990 230 1110 340 1270 160 1420 330 1500 290 1600 360V900H0Z" fill="#7d93b8" />
      <path d="M430 180l-52 62 34-9 18 30 24-22 22 20 44 30ZM1270 160l-56 65 33-10 24 31 22-24 26 22 31 4ZM990 230l-42 46 30-7 16 24 20-18 36 28Z" fill="#fff" />
      <path d="M0 520Q200 430 420 500T860 490 1260 470 1600 500V900H0Z" fill="#4d7a5c" />
      <path d="M0 600Q300 540 640 590T1200 570 1600 590V900H0Z" fill="#35603f" />
      {range(150).map((i) => {
        const row = Math.floor(i / 30), x = (i % 30) * 56 + rnd(i) * 24 - 20, y = 610 + row * 56 + rnd(i + 9) * 16;
        const w = 46 + rnd(i + 3) * 22, h = 34 + rnd(i + 4) * 34;
        const wall = ['#f3e6d3', '#c8694a', '#e8d2b0', '#b4533c', '#fbf5ea'][i % 5];
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h + 40} fill={wall} />
            <path d={`M${x - 5} ${y}l8-11h${w - 6}l8 11z`} fill="#a23e2b" />
            {range(3).map((k) => <rect key={k} x={x + 7 + k * (w / 3.3)} y={y + 9} width="7" height="11" fill="#43302b" />)}
          </g>
        );
      })}
      <g transform="translate(800 640)">
        <rect x="-230" y="40" width="460" height="44" fill="#efe9de" />
        <path d="M-180 40a180 150 0 01360 0z" fill="#fbf8f1" />
        <rect x="-48" y="-178" width="96" height="70" fill="#e2b23c" />
        <path d="M-32-150q14-12 26 0M6-150q14-12 26 0" stroke="#223" strokeWidth="4" fill="none" />
        <path d="M-42-178L0-300l42 122z" fill="#d49a24" />
        <path d="M-50-178h100M-34-208h68M-23-238h46M-13-268h26" stroke="#a87212" strokeWidth="7" />
        {[-1, 1].map((d) => range(14).map((i) => (
          <rect key={`${d}${i}`} x={d * (22 + i * 23) - 7} y={-276 + i * 20 + Math.sin(i / 2) * 8} width="14" height="15" fill={['#2563eb', '#fff', '#dc2626', '#16a34a', '#eab308'][i % 5]} />
        )))}
      </g>
    </>
  );
}

function Crowd() {
  return (
    <>
      <rect width="1600" height="900" fill="#9aa3b2" />
      {range(60).map((i) => <path key={i} d={`M${i * 60} 0l-260 900`} stroke="#aeb6c3" strokeWidth="3" />)}
      {range(230).map((i) => {
        const x = (i % 23) * 72 + rnd(i) * 56, y = Math.floor(i / 23) * 94 + rnd(i + 50) * 60;
        const coat = ['#1e293b', '#334155', '#f1f5f9', '#1d4ed8', '#7c2d12', '#475569', '#0f766e'][Math.floor(rnd(i + 2) * 7)];
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rnd(i + 8) * 360})`}>
            <ellipse rx="34" ry="19" fill={coat} /><circle r="15" fill={['#2b1d16', '#4a3323', '#111', '#8a6a4a'][i % 4]} />
          </g>
        );
      })}
    </>
  );
}

function Lake() {
  const peaks = 'M0 520L220 300 360 400 620 120 800 330 930 260 1100 420 1320 190 1600 450';
  return (
    <>
      <rect width="1600" height="900" fill="#bcd6f2" />
      <path d={`${peaks}V560H0Z`} fill="#5f7aa3" />
      <path d="M620 120l-70 85 45-13 25 42 32-30 30 28 60 26ZM1320 190l-65 72 40-12 27 38 27-28 34 26 30-2Z" fill="#fff" />
      <path d="M0 500Q300 430 640 540T1600 480V580H0Z" fill="#2f5f4a" />
      <rect y="560" width="1600" height="340" fill="#4f7fae" />
      <path d={`${peaks}V560H0Z`} fill="#3d5f8c" opacity=".4" transform="translate(0 1120) scale(1 -1)" />
      {[[380, 700, '#dc2626'], [900, 760, '#eab308'], [1220, 660, '#16a34a']].map(([x, y, c]) => <path key={String(x)} d={`M${x} ${y}q90 40 180 0q-20 34-90 36t-90-36z`} fill={String(c)} />)}
    </>
  );
}

function Banquet() {
  return (
    <>
      <rect width="1600" height="900" fill="#101a33" />
      <rect y="470" width="1600" height="430" fill="#3a2f33" />
      <Screen x={530} y={90} w={540} h={300} />
      {range(10).map((i) => <rect key={i} x={30 + i * 162} y="0" width="26" height="430" fill="#3b82f6" opacity={i > 2 && i < 7 ? 0 : 0.2} />)}
      {range(18).map((i) => {
        const row = Math.floor(i / 6), s = 0.7 + row * 0.35, x = 130 + (i % 6) * 270 + (row % 2) * 90, y = 500 + row * 135;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            {[-84, 84, -40, 40].map((c) => <rect key={c} x={c - 17} y="-44" width="34" height="62" rx="8" fill="#14161f" />)}
            <ellipse rx="96" ry="30" fill="#e7e2da" /><path d="M-96 0v34q96 36 192 0V0q-96 40-192 0z" fill="#c9c2b8" />
          </g>
        );
      })}
    </>
  );
}

export default function Picture({ scene, src, className = '', sides = false }: { scene: Scene; src?: string; className?: string; sides?: boolean }) {
  if (src) return <img src={src} alt="" loading="lazy" className={`object-cover ${className}`} />;
  return (
    <svg aria-hidden viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className}>
      {scene === 'hall' ? <Hall sides={sides} /> : scene === 'city' ? <City /> : scene === 'crowd' ? <Crowd /> : scene === 'lake' ? <Lake /> : <Banquet />}
    </svg>
  );
}
