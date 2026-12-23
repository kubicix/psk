// Flat illustration props for the blog covers.
//
// Drawing rules (keep new props consistent with these):
// - (0, 0) is the point where the prop touches the ground; up is negative y.
// - Fills only, colours only from C. Lines are for details: 4-10 px, round caps.
// - Two or three tones per object, rounded corners, no gradients, no text, no faces.
// - Wall props (window, frame, shelf, clouds, moon) use the same origin: their bottom centre.

export const C = {
  lavender: '#E6E6FA',
  lavenderDeep: '#CFC9F2',
  violet: '#9370DB',
  violetDark: '#7B52C7',
  deep: '#5B3E9E',
  deeper: '#4A2E8E',
  sky: '#B6D7FF',
  skyDeep: '#8ABAF2',
  paper: '#F8F9FF',
  white: '#FFFFFF',
  ink: '#2C3E50',
  inkDeep: '#1F2D3B',
  peach: '#F8D3BD',
  terracotta: '#E19A78',
  terracottaDark: '#C77E5C',
  butter: '#FBDD94',
  butterDark: '#EFC565',
  sage: '#97C0A8',
  sageDark: '#6C9D83',
  wood: '#C99C7A',
  woodDark: '#AD7F5E',
};

// Named tone sets for props that take a `color` option: [base, shade, light]
const TONES = {
  violet: [C.violet, C.violetDark, '#B79DEA'],
  deep: [C.deep, C.deeper, C.violet],
  terracotta: [C.terracotta, C.terracottaDark, '#EDB79B'],
  sage: [C.sage, C.sageDark, '#B9D7C5'],
  sky: [C.skyDeep, '#6BA3E4', C.sky],
  butter: [C.butter, C.butterDark, '#FDEBBD'],
};

const tone = (name = 'violet') => TONES[name];
const line = (d, color, width = 6, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const shadow = (rx) =>
  `<ellipse cx="0" cy="2" rx="${rx}" ry="${Math.max(5, rx * 0.085)}" fill="${C.deeper}" opacity=".14"/>`;
const leaf = (x, y, angle, length, width, color, rib) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})">
    <path d="M0 0C${width} ${-length * 0.25} ${width} ${-length * 0.75} 0 ${-length}C${-width} ${-length * 0.75} ${-width} ${-length * 0.25} 0 0Z" fill="${color}"/>
    ${line(`M0 -4V${-length * 0.82}`, rib, 3)}
  </g>`;
const HEART = 'M0 0C-46 -34 -62 -58 -62 -82C-62 -106 -44 -122 -26 -122C-14 -122 -5 -115 0 -105C5 -115 14 -122 26 -122C44 -122 62 -106 62 -82C62 -58 46 -34 0 0Z';
const CLOUD = 'M-92 0C-122 0 -140 -20 -140 -44C-140 -68 -120 -86 -96 -86C-88 -120 -58 -140 -24 -140C10 -140 36 -120 46 -92C54 -96 62 -98 72 -98C104 -98 128 -76 128 -48C128 -20 106 0 78 0Z';

export const PROPS = {
  // --- Furniture -----------------------------------------------------------
  armchair({ color } = {}) {
    const [base, shade, light] = tone(color);
    return `${shadow(128)}
      ${line('M-74 -40L-86 -4', C.woodDark, 12)}${line('M80 -40L92 -4', C.woodDark, 12)}
      <path d="M-108 -58C-124 -150 -130 -214 -104 -244C-86 -262 -42 -260 -26 -234C-12 -206 -8 -140 -6 -58Z" fill="${shade}"/>
      <path d="M-96 -78C-108 -150 -110 -204 -92 -226C-78 -240 -48 -238 -38 -220C-26 -196 -22 -140 -20 -78Z" fill="${base}"/>
      <rect x="-108" y="-102" width="220" height="66" rx="26" fill="${shade}"/>
      <rect x="-40" y="-138" width="136" height="46" rx="21" fill="${light}"/>
      <path d="M-74 -150C-74 -166 -62 -178 -46 -178H76C96 -178 110 -164 110 -146V-66C110 -54 102 -46 92 -46C82 -46 74 -54 74 -66V-134H-46C-62 -134 -74 -140 -74 -150Z" fill="${base}"/>`;
  },
  sofa({ color } = {}) {
    const [base, shade, light] = tone(color);
    return `${shadow(236)}
      ${line('M-184 -34L-190 -4', C.woodDark, 12)}${line('M184 -34L190 -4', C.woodDark, 12)}
      <rect x="-190" y="-214" width="380" height="170" rx="40" fill="${shade}"/>
      <rect x="-172" y="-196" width="168" height="112" rx="26" fill="${base}"/>
      <rect x="4" y="-196" width="168" height="112" rx="26" fill="${base}"/>
      <rect x="-182" y="-106" width="364" height="74" rx="24" fill="${shade}"/>
      <rect x="-172" y="-118" width="170" height="50" rx="20" fill="${light}"/>
      <rect x="2" y="-118" width="170" height="50" rx="20" fill="${light}"/>
      <rect x="-228" y="-152" width="62" height="122" rx="30" fill="${base}"/>
      <rect x="166" y="-152" width="62" height="122" rx="30" fill="${base}"/>`;
  },
  sideTable() {
    return `${shadow(84)}
      ${line('M-50 -104L-66 -4', C.woodDark, 10)}${line('M50 -104L66 -4', C.woodDark, 10)}
      <rect x="-92" y="-118" width="184" height="18" rx="9" fill="${C.wood}"/>`;
  },
  bed({ color } = {}) {
    const [base, shade, light] = tone(color);
    return `${shadow(262)}
      <rect x="-262" y="-206" width="34" height="204" rx="15" fill="${C.woodDark}"/>
      <rect x="236" y="-120" width="28" height="118" rx="13" fill="${C.woodDark}"/>
      <rect x="-244" y="-74" width="496" height="42" rx="12" fill="${C.wood}"/>
      <rect x="-232" y="-108" width="474" height="50" rx="20" fill="${C.lavender}"/>
      <g transform="rotate(-5 -160 -120)"><rect x="-222" y="-154" width="128" height="58" rx="27" fill="${C.white}"/></g>
      <path d="M-86 -122C-40 -164 150 -160 214 -132C238 -120 246 -96 246 -56H-96C-100 -86 -98 -108 -86 -122Z" fill="${base}"/>
      <path d="M-86 -122C-66 -140 -28 -150 14 -152C-6 -120 -10 -88 -6 -56H-96C-100 -86 -98 -108 -86 -122Z" fill="${light}"/>
      <path d="M-96 -72H246V-56H-96Z" fill="${shade}" opacity=".55"/>`;
  },
  lamp() {
    return `<path d="M-60 -318H60L148 0H-148Z" fill="${C.white}" opacity=".3"/>
      ${shadow(54)}
      <rect x="-5" y="-330" width="10" height="326" rx="5" fill="${C.ink}"/>
      <rect x="-46" y="-10" width="92" height="12" rx="6" fill="${C.ink}"/>
      <path d="M-40 -408H40C45 -408 49 -405 50 -400L70 -324C72 -316 67 -310 60 -310H-60C-67 -310 -72 -316 -70 -324L-50 -400C-49 -405 -45 -408 -40 -408Z" fill="${C.butter}"/>
      <path d="M14 -408H40C45 -408 49 -405 50 -400L70 -324C72 -316 67 -310 60 -310H28Z" fill="${C.butterDark}"/>`;
  },
  rug({ color = 'violet' } = {}) {
    const [, , light] = tone(color);
    return `<ellipse cx="0" cy="0" rx="330" ry="46" fill="${light}" opacity=".55"/>
      <ellipse cx="0" cy="0" rx="292" ry="37" fill="none" stroke="${C.white}" stroke-width="5" opacity=".75"/>`;
  },
  door() {
    return `${shadow(110)}
      <path d="M-104 0V-330C-104 -342 -96 -350 -84 -350H84C96 -350 104 -342 104 -330V0Z" fill="${C.wood}"/>
      <rect x="-86" y="-332" width="172" height="332" fill="${C.butter}"/>
      <path d="M-86 -332L30 -304V0H-86Z" fill="${C.deep}"/>
      <path d="M-66 -298L10 -280V-178L-66 -186Z" fill="${C.violet}"/>
      <path d="M-66 -158L10 -150V-34L-66 -34Z" fill="${C.violet}"/>
      <circle cx="16" cy="-154" r="8" fill="${C.butter}"/>`;
  },

  // --- On the wall ---------------------------------------------------------
  window({ night = false } = {}) {
    const glass = night ? C.deep : C.sky;
    return `<path d="M-112 0V-160C-112 -222 -62 -272 0 -272C62 -272 112 -222 112 -160V0Z" fill="${C.white}"/>
      <path d="M-96 -14V-160C-96 -213 -53 -256 0 -256C53 -256 96 -213 96 -160V-14Z" fill="${glass}"/>
      ${
        night
          ? `<circle cx="38" cy="-178" r="30" fill="${C.butter}"/><circle cx="52" cy="-188" r="26" fill="${glass}"/>
             <circle cx="-44" cy="-196" r="4" fill="${C.white}"/><circle cx="-62" cy="-126" r="4" fill="${C.white}"/><circle cx="40" cy="-92" r="4" fill="${C.white}"/>`
          : `<circle cx="42" cy="-186" r="28" fill="${C.butter}"/>
             <path d="M-96 -14V-74C-60 -104 -26 -98 0 -76C30 -98 66 -96 96 -66V-14Z" fill="${C.sage}"/>`
      }
      <rect x="-5" y="-262" width="10" height="252" fill="${C.white}"/>
      <rect x="-102" y="-142" width="204" height="10" fill="${C.white}"/>
      <rect x="-128" y="-10" width="256" height="18" rx="9" fill="${C.lavenderDeep}"/>`;
  },
  frame({ color = 'terracotta' } = {}) {
    const [base] = tone(color);
    return `<rect x="-62" y="-150" width="124" height="150" rx="10" fill="${C.white}"/>
      <rect x="-48" y="-136" width="96" height="122" rx="5" fill="${C.paper}"/>
      <circle cx="16" cy="-98" r="16" fill="${base}"/>
      <path d="M-48 -14V-52C-28 -76 -8 -72 6 -52C18 -64 34 -66 48 -54V-14Z" fill="${C.violet}"/>`;
  },
  shelf() {
    return `<rect x="-120" y="-12" width="240" height="14" rx="7" fill="${C.wood}"/>
      <rect x="-98" y="-84" width="22" height="72" rx="4" fill="${C.deep}"/>
      <rect x="-72" y="-74" width="18" height="62" rx="4" fill="${C.terracotta}"/>
      <rect x="-50" y="-90" width="24" height="78" rx="4" fill="${C.skyDeep}"/>
      <g transform="translate(-6 -12) rotate(14)"><rect x="-2" y="-74" width="20" height="74" rx="4" fill="${C.butter}"/></g>
      <g transform="translate(74 -12) scale(.42)">${PROPS.plant()}</g>`;
  },
  cloud({ rain = false, color } = {}) {
    const fill = color === 'dark' ? C.violetDark : C.white;
    const drops = rain
      ? [-78, -28, 22, 72].map((x, i) => line(`M${x} ${26 + (i % 2) * 14}l-12 30`, C.skyDeep, 9)).join('')
      : '';
    return `<path d="${CLOUD}" fill="${fill}"/>
      <path d="M-92 0C-122 0 -140 -20 -140 -44C-130 -24 -106 -20 -84 -22H86C104 -24 120 -34 128 -48C128 -20 106 0 78 0Z" fill="${C.deeper}" opacity=".1"/>${drops}`;
  },
  moon() {
    return `<path d="M26 -132C-24 -132 -62 -96 -62 -56C-62 -20 -30 6 12 6C40 6 62 -6 74 -26C62 -20 50 -18 38 -18C2 -18 -22 -42 -22 -74C-22 -100 -4 -122 26 -132Z" fill="${C.butter}"/>`;
  },
  stars() {
    const star = (x, y, r) =>
      `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${C.butter}"/>`;
    return star(-120, -60, 20) + star(20, -120, 15) + star(130, -40, 22) + star(-30, -14, 11);
  },
  clock() {
    return `<circle cx="0" cy="-66" r="66" fill="${C.white}"/><circle cx="0" cy="-66" r="54" fill="${C.paper}"/>
      ${line('M0 -108V-104M0 -28V-24M42 -66H38M-42 -66H-38', C.lavenderDeep, 6)}
      ${line('M0 -66V-98M0 -66L24 -54', C.deep, 8)}<circle cx="0" cy="-66" r="7" fill="${C.terracotta}"/>`;
  },

  // --- Plants and small objects -------------------------------------------
  plant() {
    const stem = 'M0 -92C-4 -150 -2 -196 2 -236';
    return `${shadow(58)}
      ${line(stem, C.sageDark, 7)}
      ${leaf(-2, -118, -72, 96, 30, C.sageDark, C.sage)}${leaf(2, -122, 70, 100, 30, C.sageDark, C.sage)}
      ${leaf(-2, -164, -48, 100, 31, C.sage, C.sageDark)}${leaf(2, -170, 46, 104, 32, C.sage, C.sageDark)}
      ${leaf(0, -208, -24, 92, 28, C.sageDark, C.sage)}${leaf(2, -212, 24, 94, 28, C.sage, C.sageDark)}
      <path d="M-46 -86H46L36 -10C35 -4 31 0 25 0H-25C-31 0 -35 -4 -36 -10Z" fill="${C.terracotta}"/>
      <path d="M10 -86H46L36 -10C35 -4 31 0 25 0H2Z" fill="${C.terracottaDark}" opacity=".55"/>
      <rect x="-54" y="-104" width="108" height="24" rx="9" fill="${C.terracottaDark}"/>`;
  },
  mug({ color = 'terracotta', steam = true } = {}) {
    const [base, shade] = tone(color);
    return `${line('M26 -40C50 -42 50 -12 24 -14', shade, 9)}
      <path d="M-30 -52H30V-16C30 -6 22 0 13 0H-13C-22 0 -30 -6 -30 -16Z" fill="${base}"/>
      <path d="M10 -52H30V-16C30 -6 22 0 13 0H4C10 -14 12 -32 10 -52Z" fill="${shade}" opacity=".55"/>
      ${steam ? line('M-10 -66C-18 -78 -2 -84 -10 -98M10 -66C2 -78 18 -84 10 -98', C.white, 5, 'opacity=".9"') : ''}`;
  },
  glass() {
    return `<path d="M-24 -66H24L18 -6C17 -2 14 0 11 0H-11C-14 0 -17 -2 -18 -6Z" fill="${C.white}" opacity=".85"/>
      <path d="M-21 -42H21L18 -6C17 -2 14 0 11 0H-11C-14 0 -17 -2 -18 -6Z" fill="${C.sky}"/>`;
  },
  notebook() {
    return `<rect x="-52" y="-16" width="104" height="16" rx="5" fill="${C.deep}"/><rect x="-46" y="-12" width="94" height="8" rx="3" fill="${C.white}"/>
      <g transform="translate(-6 -18) rotate(-6)"><rect x="-38" y="-7" width="68" height="8" rx="4" fill="${C.butter}"/><path d="M30 -7L44 -3L30 1Z" fill="${C.ink}"/></g>`;
  },
  books() {
    const book = (x, y, w, color, page) =>
      `<rect x="${x}" y="${y}" width="${w}" height="34" rx="8" fill="${color}"/><path d="M${x + w} ${y + 7}H${x + 30}a10 10 0 0 0 0 20H${x + w}Z" fill="${page}"/>${line(`M${x + 40} ${y + 17}H${x + w - 6}`, C.lavenderDeep, 3)}`;
    return `${shadow(98)}${book(-96, -34, 192, C.deep, C.paper)}${book(-82, -68, 164, C.terracotta, C.paper)}${book(-88, -102, 158, C.skyDeep, C.paper)}`;
  },
  hourglass() {
    return `${shadow(60)}
      <path d="M-42 -146H42C42 -104 9 -96 9 -80C9 -64 42 -56 42 -14H-42C-42 -56 -9 -64 -9 -80C-9 -96 -42 -104 -42 -146Z" fill="${C.white}" opacity=".9"/>
      <path d="M-31 -122H31C27 -104 6 -96 4 -84H-4C-6 -96 -27 -104 -31 -122Z" fill="${C.terracotta}"/>
      <rect x="-2" y="-86" width="4" height="58" fill="${C.terracotta}"/>
      <path d="M-34 -14C-30 -34 -12 -42 0 -42C12 -42 30 -34 34 -14Z" fill="${C.terracotta}"/>
      <rect x="-56" y="-164" width="112" height="20" rx="9" fill="${C.woodDark}"/><rect x="-56" y="-18" width="112" height="20" rx="9" fill="${C.woodDark}"/>`;
  },
  heart({ color = 'terracotta', pulse = false } = {}) {
    const [base] = tone(color);
    return `<path d="${HEART}" fill="${base}"/>${pulse ? line('M-46 -72H-22L-10 -94L6 -50L18 -72H46', C.white, 7) : ''}`;
  },
  yarn({ color, thread = 260 } = {}) {
    const [base, shade, light] = tone(color);
    return `${line(`M40 -8C${thread * 0.35} 10 ${thread * 0.45} -34 ${thread * 0.62} -14S${thread * 0.85} 6 ${thread} -8`, base, 8)}
      ${shadow(78)}<circle cx="0" cy="-76" r="76" fill="${base}"/>
      ${line('M-62 -112C-24 -134 30 -124 62 -92M-74 -84C-30 -110 36 -96 70 -58M-72 -54C-34 -80 26 -66 56 -28', light, 7)}
      ${line('M-34 -142C-58 -92 -50 -36 -20 -6M4 -150C-22 -104 -14 -40 20 -4', shade, 7)}`;
  },
  magnifier({ inside = 'heart' } = {}) {
    return `<g transform="rotate(-38 0 0)"><rect x="-12" y="-96" width="24" height="100" rx="12" fill="${C.woodDark}"/>
      <circle cx="0" cy="-168" r="84" fill="${C.deep}"/><circle cx="0" cy="-168" r="66" fill="${C.paper}"/></g>
      <g transform="translate(-103 -92) scale(.62)">${inside === 'heart' ? PROPS.heart({ pulse: true }) : ''}</g>`;
  },
  umbrella({ color } = {}) {
    const [base, shade, light] = tone(color);
    return `${line('M0 -196V-26C0 0 -36 0 -36 -24', C.woodDark, 10)}
      <path d="M-170 -190C-164 -282 -92 -344 0 -344C92 -344 164 -282 170 -190C146 -212 110 -212 86 -190C62 -212 24 -212 0 -190C-24 -212 -62 -212 -86 -190C-110 -212 -146 -212 -170 -190Z" fill="${base}"/>
      <path d="M0 -344C-46 -322 -80 -262 -86 -190C-62 -212 -24 -212 0 -190Z" fill="${light}"/>
      <path d="M0 -344C46 -322 80 -262 86 -190C110 -212 146 -212 170 -190C164 -282 92 -344 0 -344Z" fill="${shade}"/>
      ${line('M0 -344V-358', C.woodDark, 9)}`;
  },
  signpost() {
    return `${shadow(60)}<rect x="-9" y="-330" width="18" height="330" rx="8" fill="${C.woodDark}"/>
      <path d="M-26 -308H112L146 -272L112 -236H-26C-33 -236 -38 -241 -38 -248V-296C-38 -303 -33 -308 -26 -308Z" fill="${C.violet}"/>
      <path d="M26 -216H-112L-146 -180L-112 -144H26C33 -144 38 -149 38 -156V-204C38 -211 33 -216 26 -216Z" fill="${C.terracotta}"/>
      ${line('M-6 -272H92', C.white, 8, 'opacity=".75"')}${line('M6 -180H-92', C.white, 8, 'opacity=".75"')}`;
  },

  // --- Children ------------------------------------------------------------
  blocks() {
    const cube = (x, y, fill, mark) =>
      `<rect x="${x}" y="${y}" width="72" height="72" rx="13" fill="${fill}"/>${mark}`;
    return `${shadow(122)}
      ${cube(-114, -72, C.skyDeep, `<circle cx="-78" cy="-36" r="17" fill="${C.white}" opacity=".9"/>`)}
      ${cube(-36, -72, C.terracotta, `<path d="M0 -58L19 -24H-19Z" fill="${C.white}" opacity=".9"/>`)}
      ${cube(42, -72, C.violet, `<rect x="62" y="-52" width="32" height="32" rx="6" fill="${C.white}" opacity=".9"/>`)}
      <g transform="translate(-4 -148) rotate(-7)"><rect x="-36" y="0" width="72" height="72" rx="13" fill="${C.butter}"/><path d="M0 16L7 30L22 32L11 42L14 57L0 50L-14 57L-11 42L-22 32L-7 30Z" fill="${C.white}"/></g>`;
  },
  rings() {
    const ring = (y, w, fill) => `<rect x="${-w / 2}" y="${y}" width="${w}" height="38" rx="19" fill="${fill}"/>`;
    return `${shadow(92)}<rect x="-9" y="-206" width="18" height="190" rx="9" fill="${C.wood}"/>
      <rect x="-88" y="-20" width="176" height="22" rx="11" fill="${C.woodDark}"/>
      ${ring(-58, 164, C.deep)}${ring(-96, 138, C.violet)}${ring(-134, 112, C.skyDeep)}${ring(-172, 86, C.terracotta)}
      <circle cx="0" cy="-204" r="20" fill="${C.butter}"/>`;
  },
  teddy() {
    const pair = (fn) => fn(-1) + fn(1);
    return `${shadow(92)}
      ${pair((s) => `<circle cx="${s * 44}" cy="-198" r="23" fill="${C.woodDark}"/><circle cx="${s * 44}" cy="-198" r="12" fill="${C.peach}"/>`)}
      <ellipse cx="0" cy="-72" rx="58" ry="62" fill="${C.wood}"/><ellipse cx="0" cy="-66" rx="35" ry="40" fill="${C.peach}"/>
      ${pair((s) => `<g transform="translate(${s * 56} -92) rotate(${s * -26})"><ellipse rx="18" ry="38" fill="${C.woodDark}"/></g>`)}
      ${pair((s) => `<ellipse cx="${s * 50}" cy="-27" rx="35" ry="29" fill="${C.wood}"/><ellipse cx="${s * 54}" cy="-25" rx="18" ry="17" fill="${C.peach}"/>`)}
      <ellipse cx="0" cy="-160" rx="60" ry="53" fill="${C.wood}"/><ellipse cx="0" cy="-144" rx="28" ry="21" fill="${C.peach}"/>
      <ellipse cx="0" cy="-153" rx="10" ry="7" fill="${C.ink}"/>${line('M0 -146V-139M-9 -136Q0 -129 9 -136', C.ink, 3.5)}
      ${pair((s) => `<circle cx="${s * 24}" cy="-170" r="5.5" fill="${C.ink}"/>`)}`;
  },
  backpack({ color } = {}) {
    const [base, shade, light] = tone(color);
    return `${shadow(94)}${line('M-20 -204C-18 -232 18 -232 20 -204', shade, 11)}
      <rect x="-96" y="-84" width="34" height="68" rx="15" fill="${shade}"/><rect x="62" y="-84" width="34" height="68" rx="15" fill="${shade}"/>
      <path d="M-78 -24V-132C-78 -180 -46 -208 0 -208C46 -208 78 -180 78 -132V-24C78 -9 68 0 54 0H-54C-68 0 -78 -9 -78 -24Z" fill="${base}"/>
      <path d="M-78 -118V-132C-78 -180 -46 -208 0 -208C46 -208 78 -180 78 -132V-118C78 -108 70 -102 60 -102H-60C-70 -102 -78 -108 -78 -118Z" fill="${shade}"/>
      <rect x="-54" y="-78" width="108" height="60" rx="17" fill="${light}"/>${line('M-34 -56H34', base, 6)}
      <rect x="-11" y="-118" width="22" height="34" rx="7" fill="${C.butter}"/>`;
  },
  balloon({ color = 'terracotta' } = {}) {
    const [base, shade, light] = tone(color);
    return `${line('M0 -176C-22 -128 20 -84 -2 0', C.ink, 4, 'opacity=".55"')}
      <path d="M-10 -168L0 -184L10 -168Z" fill="${shade}"/>
      <path d="M0 -180C-44 -206 -66 -240 -66 -276C-66 -316 -36 -344 0 -344C36 -344 66 -316 66 -276C66 -240 44 -206 0 -180Z" fill="${base}"/>
      ${line('M-40 -290C-38 -306 -28 -318 -14 -322', light, 8)}`;
  },
  school() {
    const win = (x, y) => `<rect x="${x}" y="${y}" width="38" height="44" rx="6" fill="${C.sky}"/>`;
    return `${shadow(214)}
      <rect x="-206" y="-150" width="412" height="150" rx="10" fill="${C.peach}"/>
      <path d="M-70 -150V-206L0 -258L70 -206V0H-70Z" fill="${C.terracotta}"/>
      <path d="M-88 -196L0 -264L88 -196" fill="none" stroke="${C.deep}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="0" cy="-178" r="22" fill="${C.white}"/>${line('M0 -178V-190M0 -178L9 -174', C.deep, 5)}
      <path d="M-28 0V-78C-28 -94 -16 -106 0 -106C16 -106 28 -94 28 -78V0Z" fill="${C.deep}"/>
      ${win(-184, -118)}${win(-128, -118)}${win(90, -118)}${win(146, -118)}`;
  },

  // --- Screens and paper ---------------------------------------------------
  tablet({ on = false } = {}) {
    return `${shadow(128)}<rect x="-130" y="-184" width="260" height="184" rx="20" fill="${C.ink}"/>
      <rect x="-114" y="-168" width="228" height="152" rx="9" fill="${on ? C.sky : C.inkDeep}"/>
      ${
        on
          ? `<circle cx="0" cy="-92" r="34" fill="${C.white}"/><path d="M-10 -110L20 -92L-10 -74Z" fill="${C.violet}"/>`
          : `<path d="M-114 -168H-20L-96 -16H-114Z" fill="${C.white}" opacity=".07"/><path d="M10 -168H40L-36 -16H-66Z" fill="${C.white}" opacity=".07"/>`
      }`;
  },
  phone() {
    const bubble = (x, y, w, fill) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${fill}"/>`;
    return `${shadow(72)}<rect x="-68" y="-256" width="136" height="256" rx="25" fill="${C.ink}"/>
      <rect x="-56" y="-242" width="112" height="228" rx="15" fill="${C.paper}"/><rect x="-15" y="-234" width="30" height="7" rx="3.5" fill="${C.lavenderDeep}"/>
      ${bubble(-44, -204, 62, C.sky)}${bubble(-18, -168, 62, C.violet)}${bubble(-44, -132, 76, C.sky)}${bubble(0, -96, 44, C.violet)}
      <rect x="-44" y="-50" width="88" height="20" rx="10" fill="${C.lavender}"/>`;
  },
  laptop() {
    const person = (x, s, fill, hair) =>
      `<g transform="translate(${x} -34) scale(${s})"><path d="M-46 0C-46 -34 -24 -50 0 -50C24 -50 46 -34 46 0Z" fill="${fill}"/><circle cx="0" cy="-76" r="25" fill="${C.peach}"/><path d="M-27 -72C-30 -108 30 -108 27 -72C16 -88 -12 -90 -27 -72Z" fill="${hair}"/></g>`;
    return `${shadow(188)}<rect x="-148" y="-206" width="296" height="196" rx="18" fill="${C.ink}"/>
      <rect x="-134" y="-192" width="268" height="168" rx="8" fill="${C.lavender}"/>
      ${person(-16, 1.15, C.violet, C.ink)}<rect x="66" y="-182" width="58" height="46" rx="7" fill="${C.white}"/><g transform="translate(95 -136) scale(.42)"><path d="M-46 0C-46 -34 -24 -50 0 -50C24 -50 46 -34 46 0Z" fill="${C.terracotta}"/><circle cx="0" cy="-70" r="24" fill="${C.peach}"/></g>
      <path d="M-186 -14H186C186 -4 178 2 168 2H-168C-178 2 -186 -4 -186 -14Z" fill="${C.lavenderDeep}"/>`;
  },
  clipboard() {
    const row = (y, w) =>
      `<circle cx="-46" cy="${y}" r="10" fill="${C.violet}"/>${line(`M-51 ${y}l4 4l7 -8`, C.white, 3.5)}<rect x="-26" y="${y - 5}" width="${w}" height="10" rx="5" fill="${C.lavenderDeep}"/>`;
    return `${shadow(96)}<rect x="-94" y="-262" width="188" height="262" rx="20" fill="${C.wood}"/>
      <rect x="-76" y="-236" width="152" height="218" rx="9" fill="${C.white}"/>
      <rect x="-34" y="-278" width="68" height="36" rx="12" fill="${C.ink}"/>
      ${row(-204, 84)}${row(-170, 66)}${row(-136, 78)}
      ${line('M-52 -44L-26 -76L-2 -56L22 -92L50 -66', C.terracotta, 7)}`;
  },
  pencil({ color = 'butter' } = {}) {
    const [base, shade] = tone(color);
    return `<g transform="rotate(28)"><rect x="-13" y="-190" width="26" height="160" fill="${base}"/><rect x="2" y="-190" width="11" height="160" fill="${shade}"/>
      <rect x="-13" y="-214" width="26" height="26" rx="8" fill="${C.terracotta}"/><path d="M-13 -30L0 0L13 -30Z" fill="${C.peach}"/><path d="M-5 -12L0 0L5 -12Z" fill="${C.ink}"/></g>`;
  },
  calendar({ marked = 9 } = {}) {
    const cells = Array.from({ length: 15 }, (_, i) => {
      const x = -72 + (i % 5) * 36;
      const y = -118 + Math.floor(i / 5) * 36;
      return i === marked
        ? `<circle cx="${x}" cy="${y}" r="15" fill="${C.terracotta}"/>`
        : `<circle cx="${x}" cy="${y}" r="8" fill="${C.lavenderDeep}"/>`;
    }).join('');
    return `${shadow(104)}<rect x="-104" y="-198" width="208" height="198" rx="20" fill="${C.white}"/>
      <path d="M-104 -178C-104 -190 -96 -198 -84 -198H84C96 -198 104 -190 104 -178V-148H-104Z" fill="${C.violet}"/>
      ${line('M-52 -214V-186M52 -214V-186', C.ink, 10)}${cells}`;
  },
  battery() {
    return `${shadow(118)}<rect x="-120" y="-116" width="230" height="116" rx="24" fill="${C.ink}"/><rect x="108" y="-80" width="20" height="44" rx="8" fill="${C.ink}"/>
      <rect x="-104" y="-100" width="198" height="84" rx="12" fill="${C.paper}"/><rect x="-94" y="-90" width="42" height="64" rx="7" fill="${C.terracotta}"/>`;
  },

  // --- Talking -------------------------------------------------------------
  bubble({ color, content = 'lines', tail = 'left' } = {}) {
    const [base] = color === 'white' ? [C.white] : tone(color);
    const mark = color === 'white' ? C.lavenderDeep : C.white;
    const inner = {
      lines: line('M-54 -92H54M-54 -64H22', mark, 11),
      dots: [-36, 0, 36].map((x) => `<circle cx="${x}" cy="-78" r="11" fill="${mark}"/>`).join(''),
      heart: `<g transform="translate(0 -46) scale(.56)"><path d="${HEART}" fill="${color === 'white' ? C.terracotta : C.white}"/></g>`,
      question: `${line('M-20 -94C-20 -118 22 -118 22 -94C22 -78 0 -78 0 -62', mark, 11)}<circle cx="0" cy="-42" r="7" fill="${mark}"/>`,
    }[content];
    const s = tail === 'left' ? 1 : -1;
    return `<path d="M${s * -46} -36L${s * -62} 0L${s * -8} -34Z" fill="${base}"/><rect x="-92" y="-128" width="184" height="100" rx="34" fill="${base}"/>${inner}`;
  },
};
