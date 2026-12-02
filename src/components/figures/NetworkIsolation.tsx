/**
 * CampusNotes as three Compose networks. The point of the drawing is what is
 * absent: a container can only resolve services on a network it shares.
 */
export function NetworkIsolation() {
  return (
    <figure className="plate">
      <div className="relative w-full min-w-0 overflow-x-auto p-2 no-scrollbar sm:p-4">
        <svg
          viewBox="0 0 1000 560"
          role="img"
          aria-label="Three Docker networks stacked vertically: public_net contains the frontend and admin services, app_net contains the api and stats services, db_net contains only MongoDB. The frontend reaches the api, the api reaches the database, and no direct frontend-to-database path exists."
          className="h-auto w-full"
          style={{ minWidth: 560 }}
        >
          <defs>
            <marker id="net-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0.5 L7 4 L0 7.5 z" fill="#2f6bff" />
            </marker>
          </defs>

          <text x="40" y="32" fill="#8fb2ff" fontSize="11.5" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            COMPOSE NETWORK MAP
          </text>
          <text x="960" y="32" fill="#66738a" fontSize="10.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            campusnotes · docker-compose.yml
          </text>

          {/* public_net */}
          <rect x="40" y="66" width="920" height="124" fill="#080d16" stroke="#243147" />
          <text x="58" y="92" fill="#8fb2ff" fontSize="12" letterSpacing="1.5" fontFamily="IBM Plex Mono, monospace">
            public_net
          </text>
          {[
            { x: 66, w: 200, name: "frontend", sub: "nginx" },
            { x: 286, w: 170, name: "admin", sub: "internal surface" },
          ].map((node) => (
            <g key={node.name}>
              <rect x={node.x} y="108" width={node.w} height="64" fill="#0b1220" stroke="#2b3a51" />
              <text x={node.x + 16} y="136" fill="#e9eef8" fontSize="15" fontFamily="Inter Tight, sans-serif">
                {node.name}
              </text>
              <text x={node.x + 16} y="154" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                {node.sub}
              </text>
            </g>
          ))}
          <text x="942" y="136" fill="#99a6bc" fontSize="11.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            published ports
          </text>
          <text x="942" y="152" fill="#66738a" fontSize="10.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            this tier only
          </text>

          {/* app_net */}
          <rect x="40" y="224" width="920" height="124" fill="#080d16" stroke="#243147" />
          <text x="58" y="250" fill="#8fb2ff" fontSize="12" letterSpacing="1.5" fontFamily="IBM Plex Mono, monospace">
            app_net
          </text>
          {[
            { x: 66, w: 200, name: "api", sub: "express · rest" },
            { x: 286, w: 170, name: "stats", sub: "aggregation" },
          ].map((node) => (
            <g key={node.name}>
              <rect x={node.x} y="266" width={node.w} height="64" fill="#0b1220" stroke="#2b3a51" />
              <text x={node.x + 16} y="294" fill="#e9eef8" fontSize="15" fontFamily="Inter Tight, sans-serif">
                {node.name}
              </text>
              <text x={node.x + 16} y="312" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                {node.sub}
              </text>
            </g>
          ))}
          <text x="942" y="294" fill="#99a6bc" fontSize="11.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            no host port
          </text>
          <text x="942" y="310" fill="#66738a" fontSize="10.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            reachable by name
          </text>

          {/* db_net */}
          <rect x="40" y="382" width="920" height="110" fill="#080d16" stroke="#243147" />
          <text x="58" y="408" fill="#8fb2ff" fontSize="12" letterSpacing="1.5" fontFamily="IBM Plex Mono, monospace">
            db_net
          </text>
          <rect x="66" y="420" width="200" height="56" fill="#0b1220" stroke="#2b3a51" />
          <text x="82" y="445" fill="#e9eef8" fontSize="15" fontFamily="Inter Tight, sans-serif">
            mongo
          </text>
          <text x="82" y="462" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            named volume
          </text>
          <text x="942" y="445" fill="#99a6bc" fontSize="11.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            attached to db_net only
          </text>
          <text x="942" y="461" fill="#66738a" fontSize="10.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            state kept off public_net
          </text>

          {/* permitted paths */}
          <line x1="166" y1="172" x2="166" y2="264" stroke="#2f6bff" strokeWidth="1.3" markerEnd="url(#net-arrow)" />
          <line x1="166" y1="330" x2="166" y2="418" stroke="#2f6bff" strokeWidth="1.3" markerEnd="url(#net-arrow)" />

          {/* absent path, drawn as absent */}
          <path
            d="M266 140 H520 V300"
            fill="none"
            stroke="#66738a"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <path d="M515 296l10 8M525 296l-10 8" stroke="#b9605b" strokeWidth="1.4" />
          <text x="536" y="292" fill="#99a6bc" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
            no shared network
          </text>
          <text x="536" y="308" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            so no DNS path exists
          </text>

          {/* legend */}
          <line x1="40" y1="528" x2="66" y2="528" stroke="#2f6bff" strokeWidth="1.3" />
          <text x="74" y="532" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            permitted
          </text>
          <line x1="180" y1="528" x2="206" y2="528" stroke="#66738a" strokeDasharray="3 6" />
          <text x="214" y="532" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            absent
          </text>
          <text x="960" y="532" fill="#66738a" fontSize="10.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            names as declared in the compose file
          </text>
        </svg>
      </div>
      <figcaption className="plate-caption">
        <span>Fig. 03 — network isolation</span>
        <span className="hidden sm:inline">public_net · app_net · db_net</span>
        <span className="sm:hidden">Swipe to inspect →</span>
      </figcaption>
    </figure>
  );
}
