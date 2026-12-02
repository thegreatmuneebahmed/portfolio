/**
 * The AWS lab drawn as a plan view: internet, gateway, one VPC, two subnets,
 * two tiers, two security groups. Reconstructed from the archived Terraform
 * configuration — no account IDs, CIDRs or live resources are implied.
 */
export function VpcTopology() {
  return (
    <figure className="plate">
      <div className="relative w-full min-w-0 overflow-x-auto p-2 no-scrollbar sm:p-4">
        <svg
          viewBox="0 0 1040 520"
          role="img"
          aria-label="AWS topology: the internet reaches an internet gateway; inside one VPC a public subnet holds the web tier and route table while a private subnet holds the application tier. Security groups define which tier may reach which. Terraform defines the whole graph."
          className="h-auto w-full"
          style={{ minWidth: 600 }}
        >
          <defs>
            <marker id="vpc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0.5 L7 4 L0 7.5 z" fill="#2f6bff" />
            </marker>
          </defs>

          {/* internet */}
          <rect x="24" y="196" width="126" height="66" fill="none" stroke="#243147" strokeDasharray="3 5" />
          <text x="40" y="224" fill="#99a6bc" fontSize="12" letterSpacing="1.8" fontFamily="IBM Plex Mono, monospace">
            INTERNET
          </text>
          <text x="40" y="242" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            untrusted
          </text>

          <line x1="152" y1="229" x2="184" y2="229" stroke="#2f6bff" strokeWidth="1.3" markerEnd="url(#vpc-arrow)" />

          {/* gateway */}
          <rect x="188" y="202" width="104" height="54" fill="#0b1220" stroke="#2b3a51" />
          <text x="204" y="226" fill="#e9eef8" fontSize="14" fontFamily="Inter Tight, sans-serif">
            IGW
          </text>
          <text x="204" y="242" fill="#66738a" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            gateway
          </text>

          <line x1="294" y1="229" x2="356" y2="229" stroke="#2f6bff" strokeWidth="1.3" markerEnd="url(#vpc-arrow)" />

          {/* vpc */}
          <rect x="336" y="60" width="680" height="404" fill="#070c15" stroke="#243147" />
          <text x="358" y="88" fill="#8fb2ff" fontSize="12" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
            VPC
          </text>
          <text x="994" y="88" fill="#66738a" fontSize="10.5" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            terraform / main.tf
          </text>

          {/* public subnet */}
          <rect x="360" y="108" width="310" height="326" fill="#080d16" stroke="#243147" />
          <text x="378" y="134" fill="#99a6bc" fontSize="11" letterSpacing="1.4" fontFamily="IBM Plex Mono, monospace">
            PUBLIC SUBNET
          </text>
          <text x="378" y="152" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            route table → IGW
          </text>
          <rect x="392" y="176" width="246" height="72" fill="#0b1220" stroke="#2b3a51" />
          <text x="410" y="204" fill="#e9eef8" fontSize="15" fontFamily="Inter Tight, sans-serif">
            web tier
          </text>
          <text x="410" y="224" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            EC2 instance
          </text>
          <rect x="392" y="278" width="246" height="62" fill="none" stroke="#22304a" strokeDasharray="3 4" />
          <text x="410" y="302" fill="#8fb2ff" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            sg-web
          </text>
          <text x="410" y="319" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            ingress policy
          </text>

          {/* private subnet */}
          <rect x="700" y="108" width="296" height="326" fill="#080d16" stroke="#243147" />
          <text x="718" y="134" fill="#99a6bc" fontSize="11" letterSpacing="1.4" fontFamily="IBM Plex Mono, monospace">
            PRIVATE SUBNET
          </text>
          <text x="718" y="152" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            no internet gateway route
          </text>
          <rect x="730" y="176" width="236" height="72" fill="#0b1220" stroke="#2b3a51" />
          <text x="748" y="204" fill="#e9eef8" fontSize="15" fontFamily="Inter Tight, sans-serif">
            app tier
          </text>
          <text x="748" y="224" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            EC2 instance
          </text>
          <rect x="730" y="278" width="236" height="62" fill="none" stroke="#22304a" strokeDasharray="3 4" />
          <text x="748" y="302" fill="#8fb2ff" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            sg-app
          </text>
          <text x="748" y="319" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            ingress policy
          </text>

          {/* permitted east-west path */}
          <line x1="640" y1="212" x2="726" y2="212" stroke="#2f6bff" strokeWidth="1.3" markerEnd="url(#vpc-arrow)" />
          <text x="668" y="200" fill="#8fb2ff" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            SG ref
          </text>


          <text x="24" y="496" fill="#66738a" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            RESOURCE GRAPH · VPC, SUBNETS, IGW, ROUTES, INSTANCES, SECURITY GROUPS
          </text>
        </svg>
      </div>
      <figcaption className="plate-caption">
        <span>Fig. 04 — VPC plan view</span>
        <span className="hidden sm:inline">Public / private segmentation</span>
        <span className="sm:hidden">Swipe to inspect →</span>
      </figcaption>
    </figure>
  );
}
