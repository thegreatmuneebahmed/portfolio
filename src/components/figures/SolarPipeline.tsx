/**
 * The documented Solar Sensing method, drawn left to right.
 * Deliberately schematic: the repository does not publish imagery, weights or
 * training notebooks, so no sample prediction is shown here.
 */
export function SolarPipeline() {
  return (
    <figure className="plate">
      <div className="relative w-full min-w-0 overflow-x-auto p-2 no-scrollbar sm:p-4">
        <svg
          viewBox="0 0 1120 500"
          role="img"
          aria-label="Pipeline diagram: area of interest and annual imagery, human-verified annotation exported to Roboflow, three segmentation models trained on a shared split, then masks aggregated per grid block and served through a Flask API to a React comparison interface."
          className="h-auto w-full"
          style={{ minWidth: 620 }}
        >
          <defs>
            <clipPath id="solar-aoi">
              <path d="M56 126 L246 118 L258 246 L168 262 L64 250 Z" />
            </clipPath>
            <marker id="solar-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0.5 L7 4 L0 7.5 z" fill="#2f6bff" />
            </marker>
          </defs>

          {/* header rule with the study window */}
          <line x1="30" y1="46" x2="1090" y2="46" stroke="#151d2b" />
          {["2021", "2022", "2023", "2024", "2025"].map((year, index) => (
            <g key={year}>
              <line x1={30 + index * 265} y1="40" x2={30 + index * 265} y2="46" stroke="#2c3a50" />
              <text
                x={30 + index * 265}
                y="30"
                fill="#66738a"
                fontSize="11.5"
                letterSpacing="1.4"
                fontFamily="IBM Plex Mono, monospace"
              >
                {year}
              </text>
            </g>
          ))}
          <text
            x="30"
            y="30"
            fill="#66738a"
            fontSize="11"
            letterSpacing="1.2"
            fontFamily="IBM Plex Mono, monospace"
            className="plate-detail"
          >
            IMAGERY WINDOW
          </text>

          {/* stage frames */}
          {[
            { x: 30, w: 250 },
            { x: 310, w: 250 },
            { x: 590, w: 280 },
            { x: 900, w: 190 },
          ].map((frame) => (
            <rect key={frame.x} x={frame.x} y="66" width={frame.w} height="386" fill="none" stroke="#1b2434" />
          ))}

          {/* 01 — area of interest */}
          <text x="46" y="92" fill="#8fb2ff" fontSize="12" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            01 · AOI &amp; IMAGERY
          </text>
          <line x1="46" y1="102" x2="264" y2="102" stroke="#1b2434" />

          <path
            d="M56 126 L246 118 L258 246 L168 262 L64 250 Z"
            fill="#0a1120"
            stroke="#3a5170"
          />
          <g clipPath="url(#solar-aoi)" stroke="#22304a" strokeWidth="0.8">
            {Array.from({ length: 13 }, (_, i) => (
              <line key={`v${i}`} x1={56 + i * 17} y1="110" x2={56 + i * 17} y2="270" />
            ))}
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`h${i}`} x1="50" y1={120 + i * 15} x2="270" y2={120 + i * 15} />
            ))}
          </g>
          <g fill="#2f6bff">
            <rect x="90" y="140" width="15" height="13" opacity="0.75" />
            <rect x="158" y="170" width="15" height="13" opacity="0.55" />
            <rect x="192" y="214" width="15" height="13" opacity="0.75" />
          </g>
          <text x="56" y="286" fill="#e9eef8" fontSize="14.5" fontFamily="Inter Tight, sans-serif">
            Hayatabad, Peshawar
          </text>
          <text x="56" y="306" fill="#66738a" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
            KML / KMZ boundary
          </text>
          <text x="56" y="338" fill="#cfe0ff" fontSize="15" fontFamily="IBM Plex Mono, monospace">
            1,275 patches
          </text>
          <text x="56" y="356" fill="#66738a" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
            train / val / test
          </text>

          {/* 02 — annotation */}
          <text x="326" y="92" fill="#8fb2ff" fontSize="12" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            02 · ANNOTATION
          </text>
          <line x1="326" y1="102" x2="544" y2="102" stroke="#1b2434" />
          {[
            { y: 126, n: "1", label: "model proposals", sub: "pre-annotation pass" },
            { y: 186, n: "2", label: "manual verification", sub: "corrected by hand" },
            { y: 246, n: "3", label: "Roboflow export", sub: "COCO + YOLO masks" },
          ].map((row) => (
            <g key={row.n}>
              <rect x="326" y={row.y} width="218" height="46" fill="#0a101c" stroke="#22304a" />
              <text
                x="340"
                y={row.y + 29}
                fill="#66738a"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {row.n}
              </text>
              <text x="362" y={row.y + 22} fill="#e9eef8" fontSize="13.5" fontFamily="Inter Tight, sans-serif">
                {row.label}
              </text>
              <text x="362" y={row.y + 37} fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                {row.sub}
              </text>
            </g>
          ))}
          <text x="326" y="330" fill="#66738a" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            proposals never define
          </text>
          <text x="326" y="346" fill="#66738a" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            ground truth
          </text>

          {/* 03 — models */}
          <text x="606" y="92" fill="#8fb2ff" fontSize="12" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            03 · MODELS
          </text>
          <line x1="606" y1="102" x2="854" y2="102" stroke="#1b2434" />
          {[
            { y: 124, name: "Mask R-CNN", note: "instance masks", meta: "resnet50 · fpn" },
            { y: 184, name: "U-Net", note: "pixel-wise masks", meta: "cnn_model.py" },
            { y: 244, name: "YOLOv11-seg", note: "comparison", meta: "ultralytics" },
          ].map((row) => (
            <g key={row.name}>
              <rect x="606" y={row.y} width="248" height="50" fill="#0a101c" stroke="#22304a" />
              <text x="620" y={row.y + 23} fill="#e9eef8" fontSize="13.5" fontFamily="Inter Tight, sans-serif">
                {row.name}
              </text>
              <text x="620" y={row.y + 39} fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                {row.meta}
              </text>
              <text
                x="840"
                y={row.y + 29}
                fill="#99a6bc"
                fontSize="10.5"
                textAnchor="end"
                fontFamily="IBM Plex Mono, monospace"
              >
                {row.note}
              </text>
            </g>
          ))}
          <text x="606" y="322" fill="#66738a" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            one split, three architectures
          </text>

          {/* 04 — output */}
          <text x="916" y="92" fill="#8fb2ff" fontSize="12" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            04 · OUTPUT
          </text>
          <line x1="916" y1="102" x2="1074" y2="102" stroke="#1b2434" />
          {["masks", "grid-block totals", "yearly_stats.json", "Flask API", "React UI"].map((item, index) => (
            <g key={item}>
              <text
                x="916"
                y={132 + index * 30}
                fill={index === 4 ? "#cfe0ff" : "#99a6bc"}
                fontSize="11.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {item}
              </text>
              <line x1="916" y1={142 + index * 30} x2="1074" y2={142 + index * 30} stroke="#151d2b" />
            </g>
          ))}
          <text x="916" y="330" fill="#66738a" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            side-by-side review
          </text>

          {/* connectors */}
          {[
            { x1: 280, x2: 310 },
            { x1: 560, x2: 590 },
            { x1: 870, x2: 900 },
          ].map((link) => (
            <line
              key={link.x1}
              x1={link.x1 + 4}
              y1="258"
              x2={link.x2 - 2}
              y2="258"
              stroke="#2f6bff"
              strokeWidth="1.2"
              markerEnd="url(#solar-arrow)"
            />
          ))}

          <text x="30" y="482" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            METHOD SCHEMATIC · WEIGHTS, RAW TILES AND TRAINING NOTEBOOKS ARE NOT PUBLISHED
          </text>
        </svg>
      </div>
      <figcaption className="plate-caption">
        <span>Fig. 02 — detection pipeline</span>
        <span className="hidden sm:inline">Geospatial CV · 2021–2025 imagery</span>
        <span className="sm:hidden">Swipe to inspect →</span>
      </figcaption>
    </figure>
  );
}
