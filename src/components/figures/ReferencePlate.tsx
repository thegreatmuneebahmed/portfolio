/**
 * A reference topology drawn as an engineering plate: three tiers separated by
 * trust boundaries, with the permitted path and the absent path both stated.
 * It is a pattern diagram, not a screenshot of a deployed system.
 */
export function ReferencePlate() {
  return (
    <figure className="plate">
      <div className="relative p-3 sm:p-5">
        <svg
          viewBox="0 0 760 620"
          role="img"
          aria-label="Reference topology: an internet zone, a public edge tier, a private application tier and a private data tier, separated by trust boundaries. Only the edge publishes a port; no direct path exists from the internet to the data tier."
          className="h-auto w-full"
        >
          <defs>
            <marker id="plate-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0.5 L7 4 L0 7.5 z" fill="#2f6bff" />
            </marker>
          </defs>

          {/* frame + registration ticks */}
          <rect x="0.5" y="0.5" width="759" height="619" fill="none" stroke="#151d2b" />
          <path d="M0 0h16M0 0v16M760 620h-16M760 620v-16" fill="none" stroke="#243147" strokeWidth="1" />

          {/* title block */}
          <text x="28" y="32" fill="#8fb2ff" fontSize="14" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            FIG. 01
          </text>
          <text x="118" y="32" fill="#66738a" fontSize="14" letterSpacing="1.4" fontFamily="IBM Plex Mono, monospace">
            REFERENCE TOPOLOGY
          </text>
          <text
            x="732"
            y="32"
            fill="#66738a"
            fontSize="12.5"
            letterSpacing="1.3"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
          >
            THREE TIERS
          </text>
          <line x1="28" y1="46" x2="732" y2="46" stroke="#151d2b" />

          {/* internet */}
          <rect x="44" y="66" width="672" height="52" fill="none" stroke="#243147" strokeDasharray="3 5" />
          <text x="60" y="99" fill="#99a6bc" fontSize="18" letterSpacing="2.2" fontFamily="IBM Plex Mono, monospace">
            INTERNET
          </text>
          <text
            x="700"
            y="99"
            fill="#66738a"
            fontSize="14"
            letterSpacing="1"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
          >
            untrusted
          </text>

          {/* permitted ingress */}
          <line x1="380" y1="118" x2="380" y2="146" stroke="#2f6bff" strokeWidth="1.4" markerEnd="url(#plate-arrow)" />
          <text x="392" y="138" fill="#8fb2ff" fontSize="14" fontFamily="IBM Plex Mono, monospace">
            :443
          </text>

          {/* edge tier */}
          <rect x="44" y="150" width="672" height="112" fill="#080d16" stroke="#243147" />
          <text x="60" y="174" fill="#8fb2ff" fontSize="14" letterSpacing="1.8" fontFamily="IBM Plex Mono, monospace">
            EDGE · PUBLIC
          </text>
          <rect x="60" y="186" width="196" height="50" fill="#0b1220" stroke="#2b3a51" />
          <text x="76" y="208" fill="#e9eef8" fontSize="19" fontFamily="Inter Tight, sans-serif">
            ingress
          </text>
          <text x="76" y="225" fill="#66738a" fontSize="14" fontFamily="IBM Plex Mono, monospace">
            TLS terminated
          </text>
          <text
            x="700"
            y="208"
            fill="#99a6bc"
            fontSize="14.5"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
          >
            publishes one port
          </text>
          <text
            x="700"
            y="225"
            fill="#66738a"
            fontSize="12.5"
            textAnchor="end"
            className="plate-detail"
            fontFamily="IBM Plex Mono, monospace"
          >
            everything else closed
          </text>

          {/* trust boundary */}
          <line x1="44" y1="278" x2="732" y2="278" stroke="#243147" strokeDasharray="2 6" />
          <text x="44" y="272" fill="#66738a" fontSize="12" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            TRUST BOUNDARY
          </text>

          {/* application tier */}
          <rect x="44" y="294" width="672" height="112" fill="#080d16" stroke="#243147" />
          <text x="60" y="318" fill="#8fb2ff" fontSize="14" letterSpacing="1.8" fontFamily="IBM Plex Mono, monospace">
            APPLICATION · PRIVATE
          </text>
          <rect x="60" y="330" width="160" height="50" fill="#0b1220" stroke="#2b3a51" />
          <text x="76" y="352" fill="#e9eef8" fontSize="19" fontFamily="Inter Tight, sans-serif">
            api
          </text>
          <text x="76" y="369" fill="#66738a" fontSize="14" fontFamily="IBM Plex Mono, monospace">
            internal listener
          </text>
          <rect x="236" y="330" width="160" height="50" fill="#0b1220" stroke="#2b3a51" />
          <text x="252" y="352" fill="#e9eef8" fontSize="19" fontFamily="Inter Tight, sans-serif">
            worker
          </text>
          <text x="252" y="369" fill="#66738a" fontSize="14" fontFamily="IBM Plex Mono, monospace">
            async jobs
          </text>
          <text
            x="700"
            y="352"
            fill="#99a6bc"
            fontSize="14.5"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
          >
            no inbound route
          </text>
          <text
            x="700"
            y="369"
            fill="#66738a"
            fontSize="12.5"
            textAnchor="end"
            className="plate-detail"
            fontFamily="IBM Plex Mono, monospace"
          >
            from the internet
          </text>

          {/* second boundary */}
          <line x1="44" y1="422" x2="732" y2="422" stroke="#243147" strokeDasharray="2 6" />
          <text x="44" y="416" fill="#66738a" fontSize="12" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            TRUST BOUNDARY
          </text>

          {/* data tier */}
          <rect x="44" y="438" width="672" height="96" fill="#080d16" stroke="#243147" />
          <text x="60" y="462" fill="#8fb2ff" fontSize="14" letterSpacing="1.8" fontFamily="IBM Plex Mono, monospace">
            DATA · PRIVATE
          </text>
          <rect x="60" y="474" width="200" height="46" fill="#0b1220" stroke="#2b3a51" />
          <text x="76" y="494" fill="#e9eef8" fontSize="18" fontFamily="Inter Tight, sans-serif">
            stateful store
          </text>
          <text x="76" y="510" fill="#66738a" fontSize="13" fontFamily="IBM Plex Mono, monospace">
            persistent volume
          </text>

          {/* absent path, stated rather than implied */}
          <line x1="700" y1="497" x2="628" y2="497" stroke="#66738a" strokeWidth="1" strokeDasharray="3 5" />
          <path d="M624 493l8 8M632 493l-8 8" stroke="#b9605b" strokeWidth="1.4" />
          <text
            x="700"
            y="483"
            fill="#66738a"
            fontSize="13"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
          >
            no direct edge access
          </text>

          {/* left bracket: the private envelope */}
          <path d="M26 150v384" stroke="#243147" />
          <path d="M26 150h10M26 534h10" stroke="#243147" />
          <text
            x="18"
            y="342"
            fill="#66738a"
            fontSize="12"
            letterSpacing="2"
            textAnchor="middle"
            transform="rotate(-90 18 342)"
            fontFamily="IBM Plex Mono, monospace"
          >
            PRIVATE
          </text>

          {/* legend */}
          <line x1="44" y1="566" x2="70" y2="566" stroke="#2f6bff" strokeWidth="1.4" />
          <text x="78" y="570" fill="#66738a" fontSize="12.5" fontFamily="IBM Plex Mono, monospace">
            permitted
          </text>
          <line x1="196" y1="566" x2="222" y2="566" stroke="#66738a" strokeDasharray="3 5" />
          <text x="230" y="570" fill="#66738a" fontSize="12.5" fontFamily="IBM Plex Mono, monospace">
            absent
          </text>
          <text
            x="336"
            y="570"
            fill="#66738a"
            fontSize="12"
            className="plate-detail"
            fontFamily="IBM Plex Mono, monospace"
          >
            illustrative pattern, not a live system
          </text>
        </svg>
      </div>
      <figcaption className="plate-caption">
        <span>Fig. 01 — segmentation pattern</span>
        <span className="hidden sm:inline">Applied in the VPC and Compose projects</span>
      </figcaption>
    </figure>
  );
}
