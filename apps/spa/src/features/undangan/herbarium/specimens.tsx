import { useId } from "react";

const round = (value: number) => Math.round(value * 10) / 10;

const point = (x: number, y: number) =>
  `${String(round(x))} ${String(round(y))}`;

interface Blade {
  readonly blade: string;
  readonly rib: string;
}

const blade = (
  x: number,
  y: number,
  degrees: number,
  length: number,
  width: number
): Blade => {
  const angle = (degrees * Math.PI) / 180;
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const tipX = x + dx * length;
  const tipY = y + dy * length;
  const midX = x + dx * length * 0.45;
  const midY = y + dy * length * 0.45;

  return {
    blade: `M${point(x, y)} Q${point(midX - dy * width, midY + dx * width)} ${point(tipX, tipY)} Q${point(midX + dy * width, midY - dx * width)} ${point(x, y)}Z`,
    rib: `M${point(x, y)} L${point(x + dx * length * 0.82, y + dy * length * 0.82)}`,
  };
};

const FROND_PINNAE = 17;

const frondPinnae = Array.from({ length: FROND_PINNAE }, (_, index) => {
  const t = (index + 1) / (FROND_PINNAE + 2);
  const y = 292 - t * 272;
  const x = 60 + 5 * Math.sin(t * Math.PI);
  const length = 7 + 40 * (1 - t) ** 0.85;
  const width = length * 0.2;

  return [
    blade(x, y, -152 - t * 14, length, width),
    blade(x, y, -28 + t * 14, length, width),
  ];
}).flat();

export const FernFrond = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    focusable="false"
    viewBox="0 0 120 300"
  >
    <path className="hb-stem" d="M60 298C57 210 67 112 62 12" />
    {frondPinnae.map((pinna) => (
      <g key={pinna.blade}>
        <path className="hb-blade" d={pinna.blade} />
        <path className="hb-rib" d={pinna.rib} />
      </g>
    ))}
  </svg>
);

const JASMINE_PETALS = [0, 72, 144, 216, 288] as const;

const jasminePetals = JASMINE_PETALS.map((degrees) =>
  blade(0, 0, degrees - 90, 15, 6.4)
);

const JasmineHead = ({
  x,
  y,
  scale,
}: {
  x: number;
  y: number;
  scale: number;
}) => (
  <g transform={`translate(${String(x)} ${String(y)}) scale(${String(scale)})`}>
    {jasminePetals.map((petal) => (
      <path key={petal.blade} className="hb-petal" d={petal.blade} />
    ))}
    <circle className="hb-heart" cx="0" cy="0" r="2.6" />
  </g>
);

const jasmineLeaves = [
  blade(50, 84, -150, 30, 9),
  blade(51, 98, -28, 32, 10),
  blade(49, 118, -160, 24, 8),
];

const jasmineBud = blade(52, 60, -52, 16, 3.6);

export const JasmineSprig = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    focusable="false"
    viewBox="0 0 100 150"
  >
    <path className="hb-stem" d="M50 148C47 120 54 90 50 46" />
    <path className="hb-stem" d="M51 72C56 66 60 62 64 52" />
    {jasmineLeaves.map((leaf) => (
      <g key={leaf.blade}>
        <path className="hb-blade" d={leaf.blade} />
        <path className="hb-rib" d={leaf.rib} />
      </g>
    ))}
    <path className="hb-petal" d={jasmineBud.blade} />
    <JasmineHead scale={1} x={50} y={30} />
    <JasmineHead scale={0.62} x={67} y={46} />
  </svg>
);

const KENANGA_PETALS = [52, 72, 88, 104, 120, 138] as const;

const kenangaPetals = KENANGA_PETALS.map((degrees, index) =>
  blade(50, 34, degrees, 36 + (index % 2) * 8, 6.2)
);

const kenangaLeaves = [blade(48, 30, -160, 34, 10), blade(53, 26, -24, 30, 9)];

export const KenangaSpray = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    focusable="false"
    viewBox="0 0 100 100"
  >
    <path className="hb-stem" d="M50 2C52 12 49 22 50 34" />
    {kenangaLeaves.map((leaf) => (
      <g key={leaf.blade}>
        <path className="hb-blade" d={leaf.blade} />
        <path className="hb-rib" d={leaf.rib} />
      </g>
    ))}
    {kenangaPetals.map((petal) => (
      <path key={petal.blade} className="hb-petal" d={petal.blade} />
    ))}
    <circle className="hb-heart" cx="50" cy="34" r="3.2" />
  </svg>
);

const LEAF_FORMS = [
  { length: 62, width: 15, veins: 5 },
  { length: 54, width: 20, veins: 4 },
  { length: 66, width: 11, veins: 6 },
] as const;

const leafOf = (index: number) => {
  const form = LEAF_FORMS[index % LEAF_FORMS.length] ?? LEAF_FORMS[0];
  const outline = blade(4, 40, 0, form.length, form.width);

  const veins = Array.from({ length: form.veins }, (_, vein) => {
    const x = 10 + (vein * (form.length - 18)) / form.veins;
    const reach = form.width * 0.62 * (1 - vein / (form.veins + 1));

    return `M${point(x, 40)} Q${point(x + 5, 40 - reach * 0.5)} ${point(x + 9, 40 - reach)}M${point(x, 40)} Q${point(x + 5, 40 + reach * 0.5)} ${point(x + 9, 40 + reach)}`;
  }).join("");

  return { outline: outline.blade, veins, rib: outline.rib };
};

const LEAVES = [leafOf(0), leafOf(1), leafOf(2)] as const;

export const PressedLeaf = ({ index }: { index: number }) => {
  const leaf = LEAVES[index % LEAVES.length] ?? LEAVES[0];

  return (
    <svg
      aria-hidden="true"
      className="hb-leaf"
      focusable="false"
      viewBox="0 0 76 80"
    >
      <path className="hb-stem" d="M0 44C2 42 3 41 4 40" />
      <path className="hb-blade" d={leaf.outline} />
      <path className="hb-rib" d={leaf.rib} />
      <path className="hb-vein" d={leaf.veins} />
    </svg>
  );
};

export const PressSpot = ({ isPressed }: { isPressed: boolean }) => (
  <svg
    aria-hidden="true"
    className="hb-press"
    data-pressed={isPressed ? "" : undefined}
    focusable="false"
    viewBox="-24 -24 48 48"
  >
    <circle className="hb-press-ring" cx="0" cy="0" r="21" />
    <g className="hb-press-flower">
      <JasmineHead scale={1.15} x={0} y={0} />
    </g>
  </svg>
);

const FIBERS = [
  "M8 14c6 1 11-1 16 1",
  "M52 6c4 3 9 3 13 2",
  "M30 40c5-2 9 0 13-1",
  "M70 52c3 4 8 5 12 4",
  "M12 70c4-2 9-1 12 1",
  "M44 78c5 1 8-2 13-1",
  "M84 22c2 3 6 5 9 5",
] as const;

export const RagPaper = () => {
  const patternId = useId();

  return (
    <svg aria-hidden="true" className="hb-rag" focusable="false">
      <defs>
        <pattern
          height="96"
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="96"
        >
          {FIBERS.map((fiber) => (
            <path key={fiber} d={fiber} />
          ))}
        </pattern>
      </defs>
      <rect fill={`url(#${patternId})`} height="100%" width="100%" />
    </svg>
  );
};

const SPECIMENS = [
  { Drawing: JasmineSprig, latin: "Jasminum sambac" },
  { Drawing: KenangaSpray, latin: "Cananga odorata" },
  { Drawing: FernFrond, latin: "Nephrolepis exaltata" },
] as const;

export const Specimen = ({ index }: { index: number }) => {
  const { Drawing, latin } =
    SPECIMENS[index % SPECIMENS.length] ?? SPECIMENS[0];

  return (
    <div aria-hidden="true" className="hb-specimen-art">
      <Drawing className="hb-specimen-drawing" />
      <p className="hb-latin">{latin}</p>
    </div>
  );
};
