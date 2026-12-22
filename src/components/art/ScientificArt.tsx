import { useId } from 'react';

export const palette = ['#197f82', '#8861ae', '#d39538', '#418aa2', '#c86c62', '#5c8661'];
const bases: Record<string, string> = { A: '#f0bc60', T: '#ed9785', C: '#6cc9c0', G: '#baa1e5' };

/** Projected ribbons and paired rungs. Depth is illustrative, not an atomic structure. */
function HelixStructure({ labels = false, dark = false }: { labels?: boolean; dark?: boolean }) {
  const id = `helix-${useId().replace(/:/g, '')}`;
  const point = (step: number, strand: number) => {
    const angle = (step / 80) * Math.PI * 4 + 0.62 + strand * Math.PI;
    return { x: 165 + 66 * Math.cos(angle), y: 34 + step * 3.55, z: Math.sin(angle) };
  };
  const segments = [0, 1].flatMap((strand) =>
    Array.from({ length: 80 }, (_, step) => {
      const a = point(step, strand),
        b = point(step + 1, strand);
      return { a, b, strand, step, depth: (a.z + b.z) / 2 };
    }),
  );
  const ribbon = (front: boolean) =>
    segments
      .filter((segment) => segment.depth >= 0 === front)
      .map(({ a, b, strand, step, depth }) => (
        <path
          key={`${strand}-${step}`}
          d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
          fill="none"
          stroke={`url(#${id}-${strand})`}
          strokeWidth={9.5 + (depth + 1) * 2.5}
          strokeLinecap="round"
        />
      ));
  const rungs = Array.from({ length: 20 }, (_, i) => {
    const a = point(i * 4 + 2, 0),
      b = point(i * 4 + 2, 1);
    const pair = [
      ['A', 'T'],
      ['C', 'G'],
      ['T', 'A'],
      ['G', 'C'],
    ][i % 4];
    return { a, b, pair };
  });
  return (
    <>
      <defs>
        <linearGradient
          id={`${id}-0`}
          gradientUnits="userSpaceOnUse"
          x1="90"
          x2="245"
          y1="0"
          y2="0"
        >
          <stop stopColor="#157f80" />
          <stop offset=".45" stopColor="#7be0cc" />
          <stop offset="1" stopColor="#249991" />
        </linearGradient>
        <linearGradient
          id={`${id}-1`}
          gradientUnits="userSpaceOnUse"
          x1="90"
          x2="245"
          y1="0"
          y2="0"
        >
          <stop stopColor="#7351a6" />
          <stop offset=".5" stopColor="#ceb0ef" />
          <stop offset="1" stopColor="#8f66bc" />
        </linearGradient>
      </defs>
      <g opacity=".54">{ribbon(false)}</g>
      {rungs.map(({ a, b, pair }, i) => (
        <g key={i} opacity={Math.abs(a.x - b.x) < 35 ? 0.52 : 1}>
          <path
            d={`M${a.x} ${a.y} H163`}
            stroke={bases[pair[0]]}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d={`M167 ${b.y} H${b.x}`}
            stroke={bases[pair[1]]}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <circle cx="165" cy={a.y} r="1.25" fill={dark ? '#d9eee5' : '#52796e'} />
          {labels && i % 2 === 0 && Math.abs(a.x - b.x) > 90 && (
            <g
              fontSize="9"
              textAnchor="middle"
              fill="#203d38"
              fontFamily="Consolas, monospace"
              fontWeight="700"
            >
              <text x={(a.x + 165) / 2} y={a.y + 3}>
                {pair[0]}
              </text>
              <text x={(b.x + 165) / 2} y={b.y + 3}>
                {pair[1]}
              </text>
            </g>
          )}
        </g>
      ))}
      {ribbon(true)}
      {labels && (
        <g
          fill={dark ? '#deeee6' : '#365b52'}
          fontFamily="Consolas, monospace"
          fontSize="13"
          textAnchor="middle"
        >
          <text x={point(0, 0).x} y="17">
            5′
          </text>
          <text x={point(0, 1).x} y="17">
            3′
          </text>
          <text x={point(80, 0).x} y="342">
            3′
          </text>
          <text x={point(80, 1).x} y="342">
            5′
          </text>
        </g>
      )}
    </>
  );
}

export function Helix({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  return (
    <svg
      className={compact ? 'helix compact' : 'helix'}
      viewBox="0 0 330 360"
      role="img"
      aria-label="Illustrated DNA double helix. Teal and violet backbones run in opposite directions, with A–T and C–G base pairs between them."
    >
      <g transform="rotate(16 165 180)">
        <HelixStructure labels={!compact} dark={dark} />
      </g>
    </svg>
  );
}

/** The cell glyph retains the clone's supplied color and count label. */
export function Cell({
  x,
  y,
  color,
  label,
  size = 19,
  selected = false,
}: {
  x: number;
  y: number;
  color: string;
  label?: string;
  size?: number;
  selected?: boolean;
}) {
  const id = `cell-${useId().replace(/:/g, '')}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={id} cx="32%" cy="25%" r="80%">
          <stop stopColor="#ffffff" />
          <stop offset=".45" stopColor={color} stopOpacity=".27" />
          <stop offset="1" stopColor={color} stopOpacity=".72" />
        </radialGradient>
      </defs>
      <circle r={size + 5} fill={color} opacity={selected ? 0.16 : 0.045} />
      {selected && (
        <circle r={size + 4} fill="none" stroke={color} strokeWidth="1" strokeDasharray="2 3" />
      )}
      <circle r={size} fill={`url(#${id})`} stroke={color} strokeWidth={selected ? 2 : 1.2} />
      <path
        d={`M${-size * 0.7} ${-size * 0.17} Q${-size * 0.6} ${-size * 0.8} ${size * 0.15} ${-size * 0.78}`}
        stroke="#fff"
        strokeOpacity=".8"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx={size * 0.12}
        cy={size * 0.14}
        rx={size * 0.44}
        ry={size * 0.38}
        fill={color}
        opacity=".19"
        transform="rotate(-24)"
      />
      {[5, 78, 151, 222, 296].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d={`M0 ${-size}v-5m0 0l-3-3m3 3l3-3`}
          stroke={color}
          fill="none"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      ))}
      {label && (
        <>
          <circle r={size * 0.48} fill="#fbfdf7" fillOpacity=".9" />
          <text textAnchor="middle" dy="4" fill="#24453c" fontSize="11" fontWeight="600">
            {label}
          </text>
        </>
      )}
    </g>
  );
}

function ReadRows({ x = 104, y = 38, rows = 5 }: { x?: number; y?: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, row) => (
        <g key={row} transform={`translate(${x + (row % 2) * 9} ${y + row * 16})`}>
          {Array.from({ length: 12 }, (_, column) => (
            <rect
              key={column}
              x={column * 10}
              width="7"
              height="9"
              rx="2.5"
              fill={bases['ACGT'[(row * 3 + column) % 4]]}
            />
          ))}
        </g>
      ))}
    </>
  );
}

export function ModuleArt({ index }: { index: number }) {
  const id = `plate-${useId().replace(/:/g, '')}`;
  return (
    <svg className={`card-art plate-art plate-${index}`} viewBox="0 0 300 170" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop stopColor={palette[index]} stopOpacity=".19" />
          <stop offset="1" stopColor={palette[index]} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#9ad4d1" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="88" rx="143" ry="80" fill={`url(#${id})`} />
      <g stroke={palette[index]} strokeOpacity=".13" fill="none">
        <circle cx="150" cy="85" r="61" />
        <circle cx="150" cy="85" r="78" strokeDasharray="2 6" />
      </g>
      {index === 0 && (
        <g transform="translate(151 85) rotate(67) scale(.62) translate(-165 -180)">
          <HelixStructure />
        </g>
      )}
      {index === 1 && (
        <>
          <path
            d="M60 90 Q150 12 241 90 M87 120 Q162 154 231 63"
            stroke="#9472b3"
            strokeOpacity=".3"
            strokeDasharray="3 6"
            fill="none"
          />
          <Cell x={154} y={75} size={33} color="#8861ae" />
          <Cell x={80} y={100} size={23} color="#238f8a" />
          <Cell x={220} y={111} size={20} color="#c98933" />
          <Cell x={235} y={42} size={13} color="#238f8a" />
          <Cell x={61} y={38} size={12} color="#c98933" />
        </>
      )}
      {index === 2 && (
        <>
          {[0, 1, 2].map((column) => (
            <g key={column} transform={`translate(${36 + column * 82} 35)`}>
              <rect
                x="5"
                y="-8"
                width="61"
                height="37"
                rx="7"
                fill={palette[column]}
                opacity=".13"
                transform="rotate(-8 30 15)"
              />
              <rect
                x="2"
                y="-4"
                width="61"
                height="37"
                rx="7"
                fill={palette[column]}
                opacity=".25"
              />
              <rect width="61" height="37" rx="7" fill={palette[column]} />
              <path d="M8 5 H52" stroke="#fff" strokeOpacity=".4" strokeLinecap="round" />
              <text
                x="30"
                y="25"
                textAnchor="middle"
                fontSize="21"
                fontFamily="Georgia, serif"
                fill={column === 2 ? '#433017' : '#fff'}
              >
                {['V', 'D', 'J'][column]}
              </text>
              <path
                d={`M30 44 Q30 58 ${112 - column * 82} 70`}
                stroke={palette[column]}
                fill="none"
                strokeDasharray="3 4"
                strokeOpacity=".6"
              />
            </g>
          ))}
          <g transform="translate(100 107)">
            {[0, 1, 2].map((part) => (
              <rect key={part} x={part * 34} width="32" height="24" rx="4" fill={palette[part]} />
            ))}
          </g>
          <text
            x="150"
            y="153"
            textAnchor="middle"
            fill="#715128"
            fontSize="10"
            letterSpacing="1.4"
          >
            CHOOSE · JOIN · VARY
          </text>
        </>
      )}
      {index === 3 && (
        <>
          <g transform="translate(36 28) rotate(-10 28 60)">
            <path
              d="M7 7 H45 V93 Q45 114 26 114 Q7 114 7 93Z"
              fill={`url(#${id}-glass)`}
              stroke="#408e93"
              strokeWidth="1.5"
            />
            <path
              d="M11 67 Q26 73 41 67 V93 Q41 109 26 109 Q11 109 11 93Z"
              fill="#42a69e"
              opacity=".75"
            />
            <rect x="4" width="44" height="14" rx="4" fill="#367b82" />
            <path d="M11 18 V59" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            <path d="M30 30 H40 M33 42 H40 M30 54 H40" stroke="#67999a" />
          </g>
          <path
            d="M93 87 H111 M106 82 L111 87 L106 92"
            fill="none"
            stroke="#48817e"
            strokeWidth="1.5"
          />
          <g transform="translate(11 -1)">
            <rect
              x="111"
              y="23"
              width="142"
              height="115"
              rx="10"
              fill="#fff"
              fillOpacity=".7"
              stroke="#bad4d4"
            />
            <ReadRows x={120} y={40} />
          </g>
        </>
      )}
      {index === 4 && (
        <>
          <g transform="translate(49 78)">
            <circle r="35" fill="#e4c0bb" opacity=".2" />
            {[
              [0, 0, 11],
              [-17, -8, 8],
              [15, -13, 7],
              [-12, 16, 6],
              [10, 17, 8],
              [1, -25, 4],
              [29, 3, 4],
            ].map(([x, y, r], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={r}
                fill={palette[i % 6]}
                stroke="#fff"
                strokeWidth="2"
              />
            ))}
          </g>
          <g transform="translate(101 34)">
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d={`M0 ${i * 32} H155`}
                stroke="#dbc6c1"
                strokeWidth=".8"
                strokeDasharray="2 4"
              />
            ))}
            {[79, 52, 37, 27, 18, 11].map((height, i) => (
              <g key={i}>
                <rect
                  x={i * 26}
                  y={91 - height}
                  width="18"
                  height={height}
                  rx="4"
                  fill={palette[i]}
                />
                <path
                  d={`M${i * 26 + 4} ${95 - height} V86`}
                  stroke="#fff"
                  strokeWidth="2"
                  strokeOpacity=".3"
                />
              </g>
            ))}
            <path d="M-4 93 H158" stroke="#997b75" strokeWidth="1" />
          </g>
        </>
      )}
      {index === 5 && (
        <>
          <path d="M53 91 H250" stroke="#74958d" strokeDasharray="3 5" />
          <g transform="translate(26 40) rotate(-9 35 40)">
            <rect width="70" height="86" rx="10" fill="#dbece4" stroke="#8aafa2" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle
                key={i}
                cx={16 + (i % 3) * 19}
                cy={17 + Math.floor(i / 3) * 17}
                r="5"
                fill={i % 3 === 0 ? '#238d85' : '#fff'}
                stroke="#95b9a9"
              />
            ))}
          </g>
          <g transform="translate(113 37)">
            <rect width="66" height="94" rx="8" fill="#f9f5ff" stroke="#c6b4dc" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x="10" y={17 + i * 17} width="9" height="9" rx="2" fill={palette[i % 3]} />
                <path
                  d={`M25 ${21 + i * 17} H55`}
                  stroke="#a78dba"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </g>
          <g transform="translate(193 48) rotate(8 35 40)">
            <rect width="75" height="79" rx="8" fill="#fff9ec" stroke="#d8be86" />
            <path
              d="M12 57 L26 46 L39 49 L54 25 L63 19"
              stroke="#318b7e"
              strokeWidth="3"
              strokeLinejoin="round"
              fill="none"
            />
            <path d="M12 17 V63 H63" stroke="#bba578" fill="none" />
            {[26, 39, 54].map((x, i) => (
              <circle key={x} cx={x} cy={[46, 49, 25][i]} r="3" fill="#318b7e" />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}
