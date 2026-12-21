import { useId } from "react";
import type { ReactNode } from "react";

export const DraftingGrid = () => {
  const minorId = useId();
  const majorId = useId();

  return (
    <svg aria-hidden="true" className="cb-grid" focusable="false">
      <defs>
        <pattern
          height="16"
          id={minorId}
          patternUnits="userSpaceOnUse"
          width="16"
        >
          <path className="cb-grid-minor" d="M 16 0 L 0 0 0 16" />
        </pattern>
        <pattern
          height="80"
          id={majorId}
          patternUnits="userSpaceOnUse"
          width="80"
        >
          <rect fill={`url(#${minorId})`} height="80" width="80" />
          <path className="cb-grid-major" d="M 80 0 L 0 0 0 80" />
        </pattern>
      </defs>
      <rect fill={`url(#${majorId})`} height="100%" width="100%" />
    </svg>
  );
};

const Arrowhead = ({ side }: { side: "start" | "end" }) => (
  <svg
    aria-hidden="true"
    className="cb-dim-arrow"
    data-side={side}
    focusable="false"
    viewBox="0 0 14 14"
  >
    <path
      d={side === "start" ? "M 0 7 L 14 2 L 14 12 Z" : "M 14 7 L 0 2 L 0 12 Z"}
    />
  </svg>
);

export const DimensionLine = ({ children }: { children: ReactNode }) => (
  <div className="cb-dim">
    <span aria-hidden="true" className="cb-dim-tick" />
    <Arrowhead side="start" />
    <span aria-hidden="true" className="cb-dim-rule" />
    <span className="cb-dim-label">{children}</span>
    <span aria-hidden="true" className="cb-dim-rule" />
    <Arrowhead side="end" />
    <span aria-hidden="true" className="cb-dim-tick" />
  </div>
);

const COLUMNS = ["A", "B", "C", "D"] as const;

const ROWS = ["1", "2"] as const;

const PLOT = { x: 30, y: 26, width: 240, height: 132 } as const;

const COLUMN_WIDTH = PLOT.width / COLUMNS.length;

const ROW_HEIGHT = PLOT.height / ROWS.length;

const FOOTPRINTS = [
  {
    x: 64,
    y: 48,
    width: 112,
    height: 66,
    trees: [[222, 60] as const, [238, 128] as const],
  },
  {
    x: 148,
    y: 40,
    width: 100,
    height: 84,
    trees: [[62, 58] as const, [96, 132] as const],
  },
  {
    x: 92,
    y: 62,
    width: 136,
    height: 58,
    trees: [[54, 46] as const, [252, 50] as const],
  },
] as const;

const gridReference = (x: number, y: number) => {
  const column =
    COLUMNS[
      Math.min(COLUMNS.length - 1, Math.floor((x - PLOT.x) / COLUMN_WIDTH))
    ];

  const row =
    ROWS[Math.min(ROWS.length - 1, Math.floor((y - PLOT.y) / ROW_HEIGHT))];

  return `${column ?? "A"}-${row ?? "1"}`;
};

export const SitePlan = ({
  index,
  north,
}: {
  index: number;
  north: string;
}) => {
  const hatchId = useId();
  const footprint = FOOTPRINTS[index % FOOTPRINTS.length] ?? FOOTPRINTS[0];
  const centerX = footprint.x + footprint.width / 2;
  const centerY = footprint.y + footprint.height / 2;
  const doorY = footprint.y + footprint.height;

  return (
    <svg
      aria-hidden="true"
      className="cb-plan"
      focusable="false"
      viewBox="0 0 320 206"
    >
      <defs>
        <pattern
          height="7"
          id={hatchId}
          patternTransform="rotate(45)"
          patternUnits="userSpaceOnUse"
          width="7"
        >
          <path className="cb-plan-hatch" d="M 0 0 L 0 7" />
        </pattern>
      </defs>

      {COLUMNS.map((column, at) => (
        <text
          key={column}
          className="cb-plan-text"
          textAnchor="middle"
          x={PLOT.x + COLUMN_WIDTH * (at + 0.5)}
          y="16"
        >
          {column}
        </text>
      ))}
      {ROWS.map((row, at) => (
        <text
          key={row}
          className="cb-plan-text"
          textAnchor="middle"
          x="14"
          y={PLOT.y + ROW_HEIGHT * (at + 0.5) + 4}
        >
          {row}
        </text>
      ))}
      {[1, 2, 3].map((at) => (
        <line
          key={`c${String(at)}`}
          className="cb-plan-faint"
          x1={PLOT.x + COLUMN_WIDTH * at}
          x2={PLOT.x + COLUMN_WIDTH * at}
          y1={PLOT.y}
          y2={PLOT.y + PLOT.height}
        />
      ))}
      <line
        className="cb-plan-faint"
        x1={PLOT.x}
        x2={PLOT.x + PLOT.width}
        y1={PLOT.y + ROW_HEIGHT}
        y2={PLOT.y + ROW_HEIGHT}
      />

      <rect
        className="cb-plan-plot"
        height={PLOT.height}
        width={PLOT.width}
        x={PLOT.x}
        y={PLOT.y}
      />

      {footprint.trees.map(([x, y]) => (
        <circle
          key={`${String(x)}-${String(y)}`}
          className="cb-plan-tree"
          cx={x}
          cy={y}
          r="9"
        />
      ))}

      <rect
        className="cb-plan-building cb-draw"
        fill={`url(#${hatchId})`}
        height={footprint.height}
        pathLength={1}
        width={footprint.width}
        x={footprint.x}
        y={footprint.y}
      />
      <line
        className="cb-plan-door"
        x1={centerX - 9}
        x2={centerX + 9}
        y1={doorY}
        y2={doorY}
      />
      <path
        className="cb-plan-path cb-draw"
        d={`M ${String(centerX)} ${String(doorY)} L ${String(centerX)} 180`}
        pathLength={1}
      />

      <line
        className="cb-plan-road cb-draw"
        pathLength={1}
        x1="0"
        x2="320"
        y1="180"
        y2="180"
      />
      <line
        className="cb-plan-road cb-draw"
        pathLength={1}
        x1="0"
        x2="320"
        y1="200"
        y2="200"
      />

      <circle className="cb-plan-mark" cx={centerX} cy={centerY} r="7" />
      <line
        className="cb-plan-mark"
        x1={centerX - 12}
        x2={centerX + 12}
        y1={centerY}
        y2={centerY}
      />
      <line
        className="cb-plan-mark"
        x1={centerX}
        x2={centerX}
        y1={centerY - 12}
        y2={centerY + 12}
      />
      <text className="cb-plan-callout" x={centerX + 12} y={centerY - 12}>
        {gridReference(centerX, centerY)}
      </text>

      <g transform="translate(296 66)">
        <circle className="cb-plan-north" cx="0" cy="0" r="14" />
        <path
          className="cb-plan-north-arrow"
          d="M 0 -12 L 6 8 L 0 3 L -6 8 Z"
        />
        <text className="cb-plan-text" textAnchor="middle" x="0" y="-20">
          {north}
        </text>
      </g>
    </svg>
  );
};

export const ApprovalStamp = ({ label }: { label: string }) => (
  <span aria-hidden="true" className="cb-stamp">
    {label}
  </span>
);

export const RevisionDelta = ({ number }: { number: number }) => (
  <span aria-hidden="true" className="cb-delta">
    <svg focusable="false" viewBox="0 0 40 36">
      <path d="M 20 2 L 38 34 L 2 34 Z" />
    </svg>
    <span className="cb-delta-number">{number}</span>
  </span>
);
