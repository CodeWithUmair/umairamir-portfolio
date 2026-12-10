// Flat illustrations of what each project does, for projects with no public page to capture.
// All drawn on a 320x200 (16:10) canvas in the site palette. Deliberately not UI mockups: no real data, no metrics.

const INK = "var(--color-foreground)";
const CREAM = "var(--color-background)";
const WHITE = "var(--color-card)";
const SURFACE = "var(--color-surface)";
const ORANGE = "var(--color-accent)";
const PEACH = "var(--color-accent-300)";
const SOFT = "var(--color-accent-200)";

/** Ink-outlined box with the site's offset shadow. */
function Box({ x, y, w, h, r = 8, fill = WHITE, shadow = INK }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; shadow?: string }) {
  return (
    <>
      <rect x={x + 4} y={y + 4} width={w} height={h} rx={r} fill={shadow} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={INK} strokeWidth="2" />
    </>
  );
}

/** Placeholder lines standing in for text. */
function Lines({ x, y, widths, gap = 9, fill = INK, opacity = 0.28 }: { x: number; y: number; widths: number[]; gap?: number; fill?: string; opacity?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height="4" rx="2" fill={fill} opacity={opacity} />
      ))}
    </>
  );
}

function T({ x, y, children, size = 13, fill = INK, anchor = "start" }: { x: number; y: number; children: React.ReactNode; size?: number; fill?: string; anchor?: "start" | "middle" }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight="700" fill={fill} textAnchor={anchor} style={{ fontFamily: "var(--font-heading)" }}>
      {children}
    </text>
  );
}

function Pill({ x, y, w, label, fill = CREAM, color = INK }: { x: number; y: number; w: number; label: string; fill?: string; color?: string }) {
  return (
    <>
      <rect x={x} y={y} width={w} height="22" rx="11" fill={fill} stroke={INK} strokeWidth="2" />
      <T x={x + w / 2} y={y + 15.5} anchor="middle" fill={color}>
        {label}
      </T>
    </>
  );
}

function Check({ x, y, stroke = INK }: { x: number; y: number; stroke?: string }) {
  return <path d={`M${x} ${y}l4 4 7-8`} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />;
}

const arrow = (d: string, stroke = INK) => <path d={d} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />;

function TowTruck({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <path d="M-18 -6 L-30 -18" fill="none" strokeWidth="3" strokeLinecap="round" />
      <path d="M-30 -18v7a3 3 0 0 0 6 0" fill="none" />
      <rect x="-22" y="-6" width="28" height="11" rx="2" fill={fill} />
      <path d="M6 -14h10l8 10v9H6z" fill={fill} />
      <path d="M10 -10h5l4 6h-9z" fill={CREAM} />
      <circle cx="-12" cy="6" r="5" fill={INK} />
      <circle cx="14" cy="6" r="5" fill={INK} />
    </g>
  );
}

const ART: Record<string, { label: string; bg: string; draw: React.ReactNode }> = {
  towintel: {
    label: "Illustration: tow trucks on a city map, one driving to a job pin, beside a shared job queue",
    bg: SURFACE,
    draw: (
      <>
        <path d="M-10 62H220M-10 146H220M56 -10V210M154 -10V210M-10 196L204 -10" stroke={CREAM} strokeWidth="15" fill="none" />
        <rect x="74" y="84" width="46" height="40" rx="6" fill={PEACH} opacity="0.7" />
        <rect x="12" y="14" width="30" height="30" rx="6" fill={PEACH} opacity="0.7" />
        <path className="art-march" d="M60 146H154V70" stroke={ORANGE} strokeWidth="4" strokeDasharray="8 6" fill="none" />
        <path d="M154 66c-9-11-14-17-14-24a14 14 0 0 1 28 0c0 7-5 13-14 24z" fill={ORANGE} stroke={INK} strokeWidth="2" />
        <circle cx="154" cy="42" r="5" fill={CREAM} />
        <TowTruck x={62} y={143} fill={ORANGE} />
        <TowTruck x={50} y={59} fill={WHITE} />
        <Box x={208} y={16} w={96} h={164} />
        <T x={218} y={35}>Job queue</T>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 43})`}>
            <rect x="216" y="45" width="80" height="36" rx="6" fill={i === 0 ? SOFT : CREAM} stroke={INK} strokeWidth="1.5" />
            <circle cx="227" cy="57" r="4" fill={i === 0 ? ORANGE : PEACH} stroke={INK} strokeWidth="1.5" />
            <Lines x={236} y={55} widths={[48, 34]} />
          </g>
        ))}
      </>
    ),
  },

  "dl-chat-rag": {
    label: "Illustration: a chat widget on a web page answering a question and pointing back to the paragraph it used",
    bg: SOFT,
    draw: (
      <>
        <Box x={16} y={18} w={206} h={162} />
        <path d="M16 40H222" stroke={INK} strokeWidth="2" />
        {[28, 39, 50].map((cx) => (
          <circle key={cx} cx={cx} cy="29" r="3.5" fill={PEACH} stroke={INK} strokeWidth="1.5" />
        ))}
        <rect x="30" y="52" width="94" height="10" rx="5" fill={INK} />
        <Lines x={30} y={72} widths={[130, 118, 104]} />
        <rect x="26" y="104" width="130" height="30" rx="5" fill={PEACH} />
        <Lines x={32} y={111} widths={[114, 98]} opacity={0.55} />
        <Lines x={30} y={146} widths={[108, 124, 80]} />
        <Box x={170} y={52} w={134} h={130} r={14} fill={INK} shadow={ORANGE} />
        <rect x="212" y="64" width="80" height="26" rx="9" fill={CREAM} />
        <Lines x={221} y={71} widths={[62, 40]} />
        <rect x="182" y="98" width="100" height="48" rx="9" fill={ORANGE} />
        <Lines x={192} y={108} widths={[80, 72, 54]} opacity={0.65} />
        <Pill x={182} y={154} w={78} label="source ↗" />
        <path className="art-march" d="M156 119C172 124 160 163 181 163" stroke={INK} strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
      </>
    ),
  },

  "lightnx-defence": {
    label: "Illustration: a request for quotation going out to vendors, whose bids pass a compliance check",
    bg: INK,
    draw: (
      <>
        <path className="art-march" d="M92 94L124 47M92 94h32M92 94l32 47M204 47l32 41M204 94h32M204 141l32-41" stroke={CREAM} strokeWidth="2" strokeDasharray="5 5" fill="none" opacity="0.7" />
        <Box x={20} y={48} w={72} h={94} fill={CREAM} shadow={ORANGE} />
        <T x={30} y={68} size={14}>RFQ</T>
        <Lines x={30} y={80} widths={[50, 42, 50, 32, 46]} />
        {[28, 75, 122].map((y, i) => (
          <g key={y}>
            <Box x={124} y={y} w={76} h={38} fill={i === 1 ? ORANGE : CREAM} shadow={i === 1 ? CREAM : ORANGE} />
            <circle cx="140" cy={y + 19} r="8" fill={i === 1 ? CREAM : PEACH} stroke={INK} strokeWidth="2" />
            <Lines x={154} y={y + 13} widths={[36, 26]} opacity={0.5} />
          </g>
        ))}
        <path d="M268 54l34 12v26c0 24-15 40-34 48-19-8-34-24-34-48V66z" fill={CREAM} stroke={ORANGE} strokeWidth="4" strokeLinejoin="round" />
        <path d="M253 94l11 11 21-23" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <T x={56} y={178} fill={CREAM} anchor="middle">request</T>
        <T x={162} y={178} fill={CREAM} anchor="middle">vendor bids</T>
        <T x={268} y={178} fill={CREAM} anchor="middle">compliance</T>
      </>
    ),
  },

  "devpost-ai": {
    label: "Illustration: a branch of git commits turning into a scheduled social post",
    bg: SURFACE,
    draw: (
      <>
        <path d="M32 18V182M32 66c0 14 26 8 26 24v32c0 16-26 10-26 24" stroke={INK} strokeWidth="3" fill="none" />
        {[
          [32, 36],
          [58, 94],
          [58, 118],
          [32, 164],
        ].map(([cx, cy]) => (
          <g key={cy}>
            <circle cx={cx} cy={cy} r="8" fill={cx === 32 ? WHITE : ORANGE} stroke={INK} strokeWidth="3" />
            <Lines x={74} y={cy - 6} widths={[44, 30]} gap={8} />
          </g>
        ))}
        <g className="art-bob">
          <path d="M149 62l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
        {arrow("M128 122h40M158 112l10 10-10 10")}
        <Box x={180} y={32} w={120} h={142} />
        <circle cx="200" cy="54" r="10" fill={PEACH} stroke={INK} strokeWidth="2" />
        <Lines x={216} y={48} widths={[54, 36]} />
        <Lines x={192} y={76} widths={[94, 86, 94, 62]} />
        <rect x="192" y="118" width="96" height="26" rx="6" fill={SOFT} />
        <path d="M204 125l-6 6 6 6M218 125l6 6-6 6" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <Lines x={234} y={126} widths={[44, 30]} gap={8} />
        <Lines x={192} y={158} widths={[24]} opacity={0.6} />
        <Lines x={226} y={158} widths={[24]} opacity={0.6} />
        <circle cx="296" cy="34" r="17" fill={ORANGE} stroke={INK} strokeWidth="2" />
        {arrow("M296 24v10l7 5")}
        <T x={44} y={196}>commits</T>
        <T x={240} y={195} anchor="middle">post</T>
      </>
    ),
  },

  "chat-note-ai": {
    label: "Illustration: a pile of messy notes being summarised into one clean checklist",
    bg: SOFT,
    draw: (
      <>
        {[
          { r: -12, x: 26, y: 38, f: PEACH },
          { r: 9, x: 46, y: 66, f: WHITE },
          { r: -3, x: 30, y: 98, f: CREAM },
        ].map((n) => (
          <g key={n.y} transform={`rotate(${n.r} ${n.x + 40} ${n.y + 34})`}>
            <Box x={n.x} y={n.y} w={82} h={68} r={4} fill={n.f} />
            <path d={`M${n.x + 10} ${n.y + 18}q8-8 16 0t16 0 16 0M${n.x + 10} ${n.y + 34}q9 7 18 0t18 0M${n.x + 10} ${n.y + 50}q7-6 14 0t14 0 14 0 14 0`} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          </g>
        ))}
        {arrow("M138 108h34M162 98l10 10-10 10")}
        <path d="M122 28h90a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10h-50l-16 13 3-13h-27a10 10 0 0 1-10-10V38a10 10 0 0 1 10-10z" fill={INK} />
        <T x={167} y={50} fill={CREAM} anchor="middle" size={14}>summarize</T>
        <Box x={188} y={74} w={112} h={106} />
        <rect x="200" y="86" width="62" height="9" rx="4.5" fill={ORANGE} />
        {[110, 134, 158].map((y) => (
          <g key={y}>
            <rect x="200" y={y - 2} width="15" height="15" rx="4" fill={SOFT} stroke={INK} strokeWidth="2" />
            <Check x={202} y={y + 5} />
            <Lines x={224} y={y + 3} widths={[62]} />
          </g>
        ))}
      </>
    ),
  },

  "alpha-network": {
    label: "Illustration: traders connected in a network around a shared market chart",
    bg: INK,
    draw: (
      <>
        <path className="art-march" d="M46 46L160 100M274 40L160 100M44 156L160 100M276 158L160 100M46 46L44 156M274 40l2 118" stroke={CREAM} strokeWidth="2" strokeDasharray="4 6" fill="none" opacity="0.6" />
        <Box x={96} y={52} w={128} h={96} fill={CREAM} shadow={ORANGE} />
        {[
          [112, 112, 22, 0],
          [132, 96, 26, 1],
          [152, 104, 20, 0],
          [172, 84, 30, 1],
          [192, 70, 34, 1],
        ].map(([x, y, h, up]) => (
          <g key={x}>
            <path d={`M${x + 5} ${y - 8}v${h + 16}`} stroke={INK} strokeWidth="2" />
            <rect x={x} y={y} width="11" height={h} rx="2" fill={up ? ORANGE : INK} stroke={INK} strokeWidth="2" />
          </g>
        ))}
        {[
          [46, 46, ORANGE],
          [274, 40, PEACH],
          [44, 156, PEACH],
          [276, 158, ORANGE],
        ].map(([cx, cy, fill]) => (
          <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
            <circle r="23" fill={fill as string} stroke={CREAM} strokeWidth="3" />
            <circle cy="-6" r="7" fill={INK} />
            <path d="M-13 15a13 11 0 0 1 26 0z" fill={INK} />
          </g>
        ))}
        {[
          [76, 20],
          [212, 164],
        ].map(([x, y]) => (
          <g key={x}>
            <rect x={x} y={y} width="40" height="22" rx="9" fill={CREAM} />
            <Lines x={x + 8} y={y + 7} widths={[24, 16]} gap={7} opacity={0.5} />
          </g>
        ))}
      </>
    ),
  },

  "automation-tool": {
    label: "Illustration: videos queued on a content calendar and posted to a phone on schedule",
    bg: SURFACE,
    draw: (
      <>
        <Box x={16} y={22} w={206} h={156} />
        <path d="M16 50H222" stroke={INK} strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((c) => (
          <rect key={c} x={30 + c * 38} y="33" width="22" height="6" rx="3" fill={INK} opacity="0.55" />
        ))}
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2, 3, 4].map((c) => {
            const queued = [0, 2, 6, 8, 11, 14].includes(r * 5 + c);
            const x = 26 + c * 38;
            const y = 59 + r * 38;
            return (
              <g key={`${r}-${c}`}>
                <rect x={x} y={y} width="32" height="32" rx="6" fill={queued ? ((r + c) % 4 === 0 ? ORANGE : PEACH) : CREAM} stroke={INK} strokeWidth={queued ? 2 : 1} strokeOpacity={queued ? 1 : 0.3} />
                {queued && <path d={`M${x + 12} ${y + 9}l11 7-11 7z`} fill={INK} />}
              </g>
            );
          })
        )}
        <Box x={240} y={34} w={62} h={118} r={14} fill={INK} shadow={ORANGE} />
        <rect x="246" y="46" width="50" height="94" rx="6" fill={PEACH} />
        <path d="M263 80l22 13-22 13z" fill={INK} />
        <Lines x={252} y={122} widths={[32, 22]} gap={8} opacity={0.6} />
        {arrow("M227 100h10M232 95l5 5-5 5")}
        <circle cx="246" cy="164" r="20" fill={ORANGE} stroke={INK} strokeWidth="2" />
        {arrow("M246 152v12l8 6")}
      </>
    ),
  },

  "nightkids-nft": {
    label: "Illustration: a night sky with three mint cards, the middle one revealing its character",
    bg: INK,
    draw: (
      <>
        <circle cx="272" cy="36" r="20" fill={ORANGE} />
        <circle cx="262" cy="30" r="18" fill={INK} />
        {[
          [24, 28],
          [62, 18],
          [106, 34],
          [228, 20],
          [298, 84],
          [18, 120],
          [302, 150],
          [88, 184],
          [224, 186],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y - 5}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z`} fill={CREAM} />
        ))}
        {[42, 206].map((x, i) => (
          <g key={x} transform={`rotate(${i ? 7 : -7} ${x + 36} 112)`}>
            <Box x={x} y={60} w={72} h={104} r={10} fill={PEACH} shadow={CREAM} />
            <T x={x + 36} y={125} size={40} anchor="middle">?</T>
          </g>
        ))}
        <g className="art-bob">
          <Box x={116} y={36} w={88} h={128} r={12} fill={CREAM} shadow={ORANGE} />
          <rect x="126" y="46" width="68" height="84" rx="8" fill={ORANGE} />
          <path d="M132 130V94a28 28 0 0 1 56 0v36z" fill={INK} />
          <circle cx="160" cy="98" r="18" fill={PEACH} />
          <circle cx="153" cy="96" r="3.5" fill={INK} />
          <circle cx="167" cy="96" r="3.5" fill={INK} />
          <path d="M153 106q7 6 14 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <Lines x={130} y={140} widths={[50, 34]} />
        </g>
        <Pill x={122} y={172} w={76} label="reveal ✦" fill={ORANGE} />
      </>
    ),
  },

  "crypto-on-discounts": {
    label: "Illustration: a discount tag with coins flowing back into a wallet as cashback",
    bg: ORANGE,
    draw: (
      <>
        <g transform="rotate(-12 82 92)">
          <path d="M44 40h70l26 26v70a10 10 0 0 1-10 10H44a10 10 0 0 1-10-10V50a10 10 0 0 1 10-10z" fill={INK} />
          <circle cx="116" cy="62" r="7" fill={ORANGE} />
          <T x={85} y={124} size={58} fill={CREAM} anchor="middle">%</T>
        </g>
        <path className="art-march" d="M134 46C168 6 236 14 248 70" stroke={INK} strokeWidth="3" strokeDasharray="7 6" fill="none" />
        {arrow("M237 62l11 10 8-13")}
        <g className="art-bob">
          {[
            [158, 38],
            [196, 28],
          ].map(([cx, cy]) => (
            <g key={cx}>
              <circle cx={cx} cy={cy} r="15" fill={CREAM} stroke={INK} strokeWidth="2.5" />
              <circle cx={cx} cy={cy} r="7" fill={PEACH} stroke={INK} strokeWidth="2" />
            </g>
          ))}
        </g>
        <Box x={182} y={88} w={116} h={82} r={12} fill={CREAM} />
        <path d="M194 88l74-16a6 6 0 0 1 7 5l2 11" fill={PEACH} stroke={INK} strokeWidth="2" />
        <rect x="248" y="114" width="56" height="30" rx="8" fill={WHITE} stroke={INK} strokeWidth="2" />
        <circle cx="262" cy="129" r="5" fill={ORANGE} stroke={INK} strokeWidth="2" />
        <Pill x={90} y={164} w={86} label="cashback" />
      </>
    ),
  },

  medical: {
    label: "Illustration: a scanned paper form being read and turned into filled-in record fields",
    bg: SURFACE,
    draw: (
      <>
        <g transform="rotate(-6 78 98)">
          <Box x={30} y={32} w={96} h={132} r={4} />
          <rect x="42" y="44" width="44" height="8" rx="4" fill={INK} />
          <path d="M42 70q8-7 16 0t16 0 16 0 16 0M42 90q9 6 18 0t18 0 18 0M42 112q7-6 14 0t14 0 14 0M42 134q10 6 20 0t20 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <g className="art-bob">
            <rect x="22" y="96" width="112" height="14" fill={ORANGE} opacity="0.25" />
            <path d="M22 110h112" stroke={ORANGE} strokeWidth="3" />
          </g>
          <path d="M22 40V24h16M118 24h16v16M134 156v16h-16M38 172H22v-16" fill="none" stroke={INK} strokeWidth="3" />
        </g>
        {arrow("M148 98h28M166 88l10 10-10 10")}
        <Box x={188} y={36} w={114} h={128} />
        {[48, 86, 124].map((y) => (
          <g key={y}>
            <Lines x={198} y={y} widths={[34]} />
            <rect x="198" y={y + 9} width="94" height="20" rx="5" fill={SOFT} stroke={INK} strokeWidth="1.5" />
            <Lines x={205} y={y + 17} widths={[54]} opacity={0.7} />
            <Check x={274} y={y + 18} />
          </g>
        ))}
        <T x={26} y={192}>scan → record</T>
      </>
    ),
  },

  // Used by the home services row only, not by a project.
  "service-crm": {
    label: "Illustration: client records, a schedule and billing joined in one system",
    bg: SURFACE,
    draw: (
      <>
        <path className="art-march" d="M112 100h22M206 62l22-10M206 138l22 10" stroke={INK} strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
        <Box x={16} y={38} w={96} h={128} />
        {[52, 90, 128].map((y, i) => (
          <g key={y}>
            <circle cx="36" cy={y + 8} r="9" fill={i ? PEACH : ORANGE} stroke={INK} strokeWidth="2" />
            <Lines x={52} y={y + 2} widths={[48, 32]} />
          </g>
        ))}
        <circle cx="170" cy="100" r="36" fill={INK} />
        <path d="M156 88h28M156 100h28M156 112h18" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
        <Box x={230} y={22} w={72} h={62} />
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={239 + c * 20} y={32 + r * 16} width="14" height="11" rx="3" fill={r === 1 && c === 1 ? ORANGE : SOFT} stroke={INK} strokeWidth="1.5" />)
        )}
        <Box x={230} y={116} w={72} h={50} />
        <Lines x={240} y={128} widths={[36, 50]} />
        <Check x={284} y={152} />
        <T x={64} y={189} anchor="middle">records</T>
        <T x={266} y={103} anchor="middle">schedule</T>
        <T x={266} y={189} anchor="middle">billing</T>
      </>
    ),
  },

  "rwa-bnb-chain": {
    label: "Illustration: a building split into many small BEP-20 tokens",
    bg: SOFT,
    draw: (
      <>
        <Box x={28} y={44} w={92} h={134} r={4} fill={INK} shadow={ORANGE} />
        {[0, 1, 2, 3].flatMap((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={40 + c * 26} y={58 + r * 24} width="16" height="14" rx="2" fill={(r + c) % 3 === 0 ? ORANGE : CREAM} />)
        )}
        <rect x="62" y="156" width="24" height="22" fill={CREAM} />
        <path d="M14 178h120" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        {arrow("M138 108h26M154 98l10 10-10 10")}
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => {
            const x = 194 + c * 42 + (r % 2) * 12;
            const y = 68 + r * 40;
            return (
              <g key={`${r}-${c}`} transform={`translate(${x} ${y})`}>
                <path d="M0 -18l16 9v18L0 18-16 9V-9z" fill={r === 1 && c === 1 ? ORANGE : WHITE} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                <rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" fill={INK} />
              </g>
            );
          })
        )}
        <g className="art-chain">
          <Pill x={188} y={18} w={72} label="BEP-20" />
          <Pill x={206} y={174} w={80} label="low fees" fill={ORANGE} />
        </g>
      </>
    ),
  },

  "rwa-algorand": {
    label: "Illustration: a property issued as an Algorand asset with transfer rules enforced by the chain",
    bg: INK,
    draw: (
      <>
        <Box x={18} y={56} w={108} h={110} fill={CREAM} shadow={ORANGE} />
        <path d="M36 112l36-32 36 32v38H36z" fill={PEACH} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="62" y="124" width="20" height="26" fill={INK} />
        <path d="M28 116l44-40 44 40" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <g className="art-bob">
          <circle cx="132" cy="58" r="30" fill={ORANGE} stroke={CREAM} strokeWidth="3" />
          <T x={132} y={63} size={15} anchor="middle">ASA</T>
        </g>
        <path className="art-march" d="M132 112h40" stroke={CREAM} strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
        <Box x={176} y={38} w={126} h={128} fill={CREAM} shadow={ORANGE} />
        <T x={188} y={58} size={14}>Asset rules</T>
        {["allow-list", "freeze", "clawback"].map((rule, i) => (
          <g key={rule} transform={`translate(0 ${i * 30})`}>
            <rect x="188" y="70" width="28" height="16" rx="8" fill={ORANGE} stroke={INK} strokeWidth="2" />
            <circle cx="208" cy="78" r="5" fill={CREAM} stroke={INK} strokeWidth="1.5" />
            <T x={224} y={82}>{rule}</T>
          </g>
        ))}
        <T x={72} y={189} fill={CREAM} anchor="middle">property</T>
        <T x={239} y={189} fill={CREAM} anchor="middle">enforced on chain</T>
      </>
    ),
  },
};

export function ProjectArt({ slug, className }: { slug: string; className?: string }) {
  const art = ART[slug];
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={art?.label ?? "Two triangles, the site's mark"} className={className}>
      <rect width="320" height="200" fill={art?.bg ?? SOFT} />
      {art?.draw ?? (
        <>
          <polygon points="182,58 224,148 140,148" fill={ORANGE} />
          <polygon points="140,40 190,148 90,148" fill={INK} />
        </>
      )}
    </svg>
  );
}
