import { useId, useState } from 'react';

const parts = [
  {
    id: 'boundary',
    name: 'Cell boundary',
    color: '#11666b',
    explanation:
      'The boundary encloses the cell. Receptors are embedded in this surface, where they can encounter molecules outside the cell.',
  },
  {
    id: 'nucleus',
    name: 'Nucleus & DNA',
    color: '#7850a3',
    explanation:
      'DNA is packaged inside the nucleus. The enlarged DNA detail is a visual guide; its size and arrangement here are simplified.',
  },
  {
    id: 'receptor',
    name: 'Surface receptor',
    color: '#a26520',
    explanation:
      'This is a simplified receptor at the cell surface. Later, you will explore how immune receptors vary and how their sequences can be measured.',
  },
] as const;

export default function CellAtlas() {
  const [selected, setSelected] = useState(1);
  const id = `atlas-${useId().replace(/:/g, '')}`;
  return (
    <figure className="cell-atlas">
      <div className="atlas-plate-heading">
        <span>FIG. 01 / A CLOSER LOOK</span>
        <span>Cell → nucleus → DNA</span>
      </div>
      <svg
        className="atlas-cell-picture"
        viewBox="0 0 600 340"
        role="img"
        aria-label={`Illustrated immune cell. 1: cell boundary. 2: nucleus containing DNA. 3: a receptor at the surface. Highlighted: ${parts[selected].name}.`}
      >
        <defs>
          <radialGradient id={`${id}-halo`}>
            <stop stopColor="#a0d9c7" stopOpacity=".4" />
            <stop offset="1" stopColor="#eaf4e8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-cell`} cx="32%" cy="24%" r="83%">
            <stop stopColor="#f7fff0" />
            <stop offset=".43" stopColor="#a9dfc7" />
            <stop offset=".8" stopColor="#6dbbb2" />
            <stop offset="1" stopColor="#3c9699" />
          </radialGradient>
          <radialGradient id={`${id}-nucleus`} cx="32%" cy="24%" r="83%">
            <stop stopColor="#f3deff" />
            <stop offset=".6" stopColor="#bba0dd" />
            <stop offset="1" stopColor="#8263b1" />
          </radialGradient>
          <linearGradient id={`${id}-receptor`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#efbf5d" />
            <stop offset="1" stopColor="#b56b31" />
          </linearGradient>
        </defs>
        <ellipse cx="300" cy="180" rx="222" ry="155" fill={`url(#${id}-halo)`} />
        <ellipse cx="303" cy="304" rx="111" ry="10" fill="#205e59" opacity=".07" />
        <circle
          cx="300"
          cy="177"
          r="145"
          stroke="#86b6ab"
          strokeOpacity=".3"
          strokeDasharray="2 7"
          fill="none"
        />
        <ellipse
          cx="300"
          cy="177"
          rx="145"
          ry="119"
          fill={`url(#${id}-cell)`}
          stroke="#328c88"
          strokeWidth={selected === 0 ? 5 : 2.5}
        />
        <ellipse
          cx="300"
          cy="177"
          rx="137"
          ry="111"
          fill="none"
          stroke="#dbf4d8"
          strokeOpacity=".7"
          strokeWidth="2"
        />
        <path
          d="M190 133 C213 80 284 65 339 81"
          stroke="#f8fff0"
          strokeOpacity=".8"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        {[
          [203, 174, 3],
          [230, 253, 4],
          [362, 222, 3],
          [391, 161, 4],
          [346, 112, 3],
          [262, 97, 2],
          [363, 260, 2],
          [209, 212, 2],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#317d79" opacity=".2" />
        ))}
        <ellipse
          cx="285"
          cy="180"
          rx="65"
          ry="62"
          fill={`url(#${id}-nucleus)`}
          stroke={selected === 1 ? '#724a9e' : '#9276b7'}
          strokeWidth={selected === 1 ? 3.5 : 2}
          transform="rotate(-15 285 180)"
        />
        <path
          d="M248 148 C265 128 306 128 322 153"
          fill="none"
          stroke="#f1e2ff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M257 166 C241 181 267 204 282 190 S312 176 318 198 M271 146 C296 139 312 158 298 165 M259 214 Q288 232 309 213"
          stroke="#78599f"
          fill="none"
          strokeWidth="2"
          opacity=".45"
        />
        <g transform="translate(278 151) rotate(12 0 30)" fill="none" strokeLinecap="round">
          <path d="M-11 0 C24 14 -24 40 11 58" stroke="#654890" strokeWidth="4" />
          <path d="M11 0 C-24 14 24 40 -11 58" stroke="#faf0ff" strokeWidth="4" />
          {[4, 13, 22, 31, 40, 49].map((y, i) => (
            <path
              key={y}
              d={`M${-Math.abs(9 * Math.cos(y / 11))} ${y} H${Math.abs(9 * Math.cos(y / 11))}`}
              stroke={i % 2 ? '#a57dbd' : '#f2cf9c'}
              strokeWidth="2"
            />
          ))}
        </g>
        <g stroke={`url(#${id}-receptor)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M413 103 L432 81 L432 57 M432 81 L456 76"
            strokeWidth={selected === 2 ? 10 : 8}
          />
          <path
            d="M173 122 L154 107 L150 90 M154 107 L136 113 M368 282 L378 302 L394 310 M378 302 L368 317"
            strokeWidth="5"
            opacity=".65"
          />
        </g>
        {selected === 2 && (
          <circle
            cx="434"
            cy="77"
            r="31"
            fill="none"
            stroke="#b87b27"
            strokeWidth="1.5"
            strokeDasharray="3 5"
          />
        )}
        <g fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M92 176 H152" stroke={parts[0].color} />
          <path d="M280 41 V107 L284 132" stroke={parts[1].color} />
          <path d="M520 77 H465" stroke={parts[2].color} />
        </g>
        {[
          [78, 176],
          [280, 27],
          [534, 77],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="15"
              fill={selected === i ? parts[i].color : '#fcfdf6'}
              stroke={parts[i].color}
              strokeWidth="1.3"
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              fontFamily="Segoe UI, sans-serif"
              fontSize="16"
              fontWeight="600"
              fill={selected === i ? '#fff' : parts[i].color}
            >
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        <div
          className="atlas-part-controls"
          role="group"
          aria-label="Explore the cell illustration"
        >
          {parts.map((part, i) => (
            <button
              key={part.id}
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              className={`atlas-part atlas-${part.id}`}
            >
              <span>{i + 1}</span>
              {part.name}
            </button>
          ))}
        </div>
        <p className="atlas-explanation" role="status">
          <strong>{parts[selected].name}.</strong> {parts[selected].explanation}
        </p>
        <small>Illustrated cell · simplified shapes and scale</small>
      </figcaption>
    </figure>
  );
}
