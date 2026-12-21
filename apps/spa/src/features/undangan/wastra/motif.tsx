import { useId } from "react";

const PETALS = [0, 45, 90, 135, 180, 225, 270, 315] as const;

const Flower = ({ size, x, y }: { size: number; x: number; y: number }) => (
  <g transform={`translate(${String(x)} ${String(y)}) scale(${String(size)})`}>
    {PETALS.map((angle) => (
      <ellipse
        key={angle}
        cx="0"
        cy="-6"
        rx="2.2"
        ry="4"
        transform={`rotate(${String(angle)})`}
      />
    ))}
    <circle className="ws-flower-heart" cx="0" cy="0" r="2" />
  </g>
);

export const TruntumField = () => {
  const patternId = useId();

  return (
    <svg aria-hidden="true" className="ws-cloth" focusable="false">
      <defs>
        <pattern
          height="64"
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="64"
        >
          <Flower size={1} x={16} y={16} />
          <Flower size={1} x={48} y={48} />
          <circle className="ws-cecek" cx="48" cy="16" r="1.4" />
          <circle className="ws-cecek" cx="16" cy="48" r="1.4" />
          <circle className="ws-cecek" cx="32" cy="32" r="1" />
          <circle className="ws-cecek" cx="0" cy="32" r="1" />
          <circle className="ws-cecek" cx="32" cy="0" r="1" />
        </pattern>
      </defs>
      <rect fill={`url(#${patternId})`} height="100%" width="100%" />
    </svg>
  );
};

export const Bloom = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    aria-hidden="true"
    className="ws-bloom"
    data-open={isOpen ? "" : undefined}
    focusable="false"
    viewBox="-12 -12 24 24"
  >
    <Flower size={1} x={0} y={0} />
  </svg>
);

export const Tumpal = () => {
  const patternId = useId();

  return (
    <svg aria-hidden="true" className="ws-tumpal" focusable="false">
      <defs>
        <pattern
          height="28"
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="24"
        >
          <path d="M0 27L12 3L24 27Z" />
          <circle cx="12" cy="19" r="1.6" />
        </pattern>
      </defs>
      <rect fill={`url(#${patternId})`} height="28" width="100%" />
    </svg>
  );
};
