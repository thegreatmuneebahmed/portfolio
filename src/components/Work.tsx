import type { ReactNode } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { SectionHead } from "./SectionHead";
import { SolarPipeline } from "./figures/SolarPipeline";
import { NetworkIsolation } from "./figures/NetworkIsolation";
import { VpcTopology } from "./figures/VpcTopology";

const SOLAR_REPO = "https://github.com/thegreatmuneebahmed/fyp-solar-sensing";
const BOOTCAMP_REPO = "https://github.com/thegreatmuneebahmed/bootcamp-lab";
const AWS_REPO = "https://github.com/thegreatmuneebahmed/aws-three-tier-devops-lab";
const AFTERSHOCK_REPO = "https://github.com/thegreatmuneebahmed/aftershock";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-5">
      <h4 className="label-cell">{label}</h4>
      <div className="prose-body mt-3.5 space-y-3">{children}</div>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-4 before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-2 before:bg-line-strong"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Decisions({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={item} className="relative pl-7">
          <span className="absolute left-0 top-0 font-mono text-[10px] text-accent-soft">
            {String(index + 1).padStart(2, "0")}
          </span>
          {item}
        </li>
      ))}
    </ol>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-3">
          <span>{item}</span>
          {index < items.length - 1 ? (
            <span aria-hidden="true" className="text-line-strong">
              /
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function Limits({ children }: { children: ReactNode }) {
  return (
    <div className="border-l-2 border-accent/60 pl-4 sm:pl-5">
      <h4 className="label-cell">Limitations</h4>
      <p className="prose-body mt-2.5 max-w-2xl">{children}</p>
    </div>
  );
}

function ProjectMeta({
  index,
  context,
  year,
  repo,
  repoLabel,
}: {
  index: string;
  context: string;
  year: string;
  repo?: string;
  repoLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-line pb-4">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[11px] tracking-[0.1em] text-accent-soft">{index}</span>
        <span className="eyebrow">{context}</span>
      </div>
      <div className="flex items-center gap-6">
        <span className="font-mono text-[10.5px] tracking-[0.08em] text-faint">{year}</span>
        {repo ? (
          <a
            href={repo}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted"
          >
            {repoLabel ?? "Repository"}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-faint">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Private repository
          </span>
        )}
      </div>
    </div>
  );
}

/* ── 01 · Solar Sensing ─────────────────────────────────────── */

function SolarProject() {
  return (
    <article className="project-block" id="solar">
      <ProjectMeta
        index="06"
        context="Applied research · final year project"
        year="2024 — 2025"
        repo={SOLAR_REPO}
        repoLabel="Repository"
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="project-title">Solar Sensing</h3>
          <p className="mt-4 max-w-xl text-[0.975rem] leading-relaxed text-muted">
            Rooftop photovoltaic detection across Hayatabad, Peshawar — five years of satellite
            imagery, three segmentation architectures, and block-level counts a human can check
            against the source tile.
          </p>
        </div>
        <div className="lg:col-span-5 lg:pt-2">
          <p className="prose-body max-w-md">
            The system is a research pipeline, not a product: it exists to answer how much rooftop
            solar can be measured from public imagery, and where that measurement stops being
            reliable.
          </p>
        </div>
      </div>

      <div className="mt-10 min-w-0">
        <SolarPipeline />
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-12">
        <p className="label-cell md:col-span-2">Architecture</p>
        <p className="prose-body max-w-3xl md:col-span-10">
          Annual composites are tiled into patches, annotated against a shared train/validation/test
          split, and passed through three models. Predicted masks are aggregated per grid block and
          written to <span className="font-mono text-[12px] text-muted">yearly_stats.json</span>,
          which a Flask service exposes to a React interface for side-by-side tile and mask review.
        </p>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-4">
        {[
          { value: "5", label: "annual composites" },
          { value: "1,275", label: "curated patches" },
          { value: "3", label: "model architectures" },
          { value: "1", label: "area of interest" },
        ].map((stat) => (
          <div key={stat.label} className="bg-ink px-4 py-5 sm:px-5">
            <dt className="label-cell">{stat.label}</dt>
            <dd className="mt-2 font-mono text-[1.5rem] leading-none text-paper">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
        <Field label="Problem">
          <p>
            Rooftop solar adoption is distributed and poorly mapped. Counting installations by hand
            does not scale past a few blocks, and a single model output is hard to audit. The project
            asked whether segmentation could produce block-level counts that a human could verify
            against imagery.
          </p>
        </Field>

        <Field label="Implementation">
          <Bullets
            items={[
              "Defined the area of interest in KML/KMZ and assembled 2021–2025 imagery from Google Earth Pro.",
              "Curated 1,275 patches across train, validation and test sets — proposals generated by a Hugging Face model, then verified and corrected by hand.",
              "Exported annotations to Roboflow in COCO and YOLO segmentation formats so one split could serve every architecture.",
              "Trained Mask R-CNN (maskrcnn_resnet50_fpn) for instance masks, a U-Net/CNN for pixel-wise masks, and YOLOv11-seg for comparison.",
              "Aggregated per year into yearly_stats.json and built the Flask API with OTP-gated access.",
              "Wrote the React 18 + TypeScript interface for comparing a source tile with its predicted mask.",
            ]}
          />
        </Field>

        <Field label="Engineering decisions">
          <Decisions
            items={[
              "Three architectures instead of one. Instance, pixel-wise and real-time segmentation fail differently; comparing them is more honest than quoting a single score.",
              "Human verification after machine proposals. Proposals accelerate annotation; they are not allowed to define ground truth.",
              "Aggregate per grid block, not per image. A block-level total can be checked against the imagery it came from.",
              "Keep checkpoints out of Git. Weights of roughly 335 MB and 93 MB are excluded by documented decision, not by accident.",
            ]}
          />
        </Field>

        <Field label="Challenges">
          <p>
            Roofs occupy a small fraction of each patch, so the classes are heavily imbalanced.
            Shadows, seasonal variation and differing capture conditions across five annual
            composites change what a roof looks like. Keeping one split consistent across three model
            families was the only way the comparison meant anything.
          </p>
        </Field>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <h4 className="label-cell">Stack</h4>
          <div className="mt-3">
            <Stack
              items={[
                "PyTorch",
                "Mask R-CNN",
                "U-Net",
                "YOLOv11-seg",
                "OpenCV",
                "Roboflow",
                "Flask",
                "React",
                "TypeScript",
                "Google Earth Pro",
              ]}
            />
          </div>
        </div>
        <div className="md:col-span-8">
          <Limits>
            Hayatabad only — generalisation to other cities is unmeasured. Annual forecasting was
            exploratory, not validated. The public repository carries the area of interest,
            imagery-acquisition scripts and documentation; model weights, raw tiles and training
            notebooks are not published, so the reported results cannot be reproduced from the
            repository alone.
          </Limits>
        </div>
      </div>
    </article>
  );
}

/* ── 02 · CampusNotes ───────────────────────────────────────── */

function CampusNotesProject() {
  return (
    <article className="project-block" id="campusnotes">
      <ProjectMeta index="03" context="Container systems · coursework" year="2025" />

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h3 className="project-title">CampusNotes</h3>
          <p className="mt-4 text-[0.975rem] leading-relaxed text-muted">
            A notes application split into five services across three isolated Docker networks, then
            migrated onto Kubernetes.
          </p>

          <div className="mt-8 space-y-6">
            <p className="prose-body">
              A single-container demo proves nothing about service boundaries. The requirement here
              was a system where the frontend, admin surface, API, statistics worker and database each
              had a defined network position — and where a compromise in one tier could not reach
              another directly.
            </p>
            <p className="border-l border-accent/50 pl-4 font-serif text-[1.15rem] italic leading-snug text-ice">
              In Compose, isolation is not a policy you remember to apply. It is which network you
              attached the container to.
            </p>
          </div>

          <div className="mt-9 grid gap-8 sm:grid-cols-2">
            <Field label="Decisions">
              <Decisions
                items={[
                  "One network per trust level rather than one flat network.",
                  "The database never attaches to public_net; the API is the only path to state.",
                  "A StatefulSet for MongoDB in the cluster lab, so identity and storage follow the pod.",
                  "Minikube named explicitly — a single-node cluster, not production HA.",
                ]}
              />
            </Field>
            <Field label="Challenges">
              <p>
                Compose DNS resolution and published ports are easy to conflate; debugging meant
                inspecting networks rather than reading logs. Moving to manifests exposed how much
                Compose had been doing implicitly.
              </p>
            </Field>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <NetworkIsolation />

          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {[
              {
                name: "public_net",
                body: "Frontend and admin only. The single tier with published host ports.",
              },
              {
                name: "app_net",
                body: "API and statistics worker. Resolvable by service name, unreachable from outside.",
              },
              {
                name: "db_net",
                body: "MongoDB and its named volume. No other service joins this network.",
              },
            ].map((network) => (
              <div key={network.name} className="border-t border-line pt-3.5">
                <h4 className="font-mono text-[11.5px] tracking-[0.06em] text-accent-soft">
                  {network.name}
                </h4>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{network.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
        <Field label="Implementation">
          <Bullets
            items={[
              "Five services: frontend, admin, api, stats and mongo, with Nginx serving the frontend and proxying API traffic.",
              "Node.js and Express over MongoDB, configured through environment variables kept out of version control.",
              "User-defined bridge networks so service-name DNS resolves only within a shared network.",
              "Kubernetes migration: Deployments for stateless services, a headless Service and a StatefulSet for the database.",
              "Storage labs covering named volumes that survive container recreation.",
            ]}
          />
        </Field>
        <div className="space-y-8">
          <div>
            <h4 className="label-cell">Stack</h4>
            <div className="mt-3">
              <Stack
                items={[
                  "Docker",
                  "Compose",
                  "Kubernetes",
                  "Minikube",
                  "Node.js",
                  "Express",
                  "MongoDB",
                  "Nginx",
                ]}
              />
            </div>
          </div>
          <Limits>
            Academic and local scope: single-host Compose and a single-node Minikube cluster, with no
            cloud load balancer, TLS termination or backup strategy. The source lives in a private
            coursework archive and is not published.
          </Limits>
        </div>
      </div>
    </article>
  );
}

/* ── 03 · Bootcamp Lab ──────────────────────────────────────── */

const MODULES = [
  { index: "01", focus: "Linux fundamentals and a first container", status: "Complete" },
  { index: "02", focus: "Compose, storage and container networking", status: "Complete" },
  { index: "03", focus: "Multi-container applications", status: "Planned" },
  { index: "04", focus: "Linux networking and troubleshooting", status: "Planned" },
  { index: "05", focus: "CI/CD with GitHub Actions", status: "Planned" },
  { index: "06", focus: "Terraform and infrastructure as code", status: "Planned" },
  { index: "07", focus: "Deployment, monitoring and final build", status: "Planned" },
] as const;

function BootcampProject() {
  return (
    <article className="project-block" id="bootcamp">
      <ProjectMeta
        index="05"
        context="Hands-on lab · self-directed"
        year="2025"
        repo={BOOTCAMP_REPO}
        repoLabel="Repository"
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="project-title">Bootcamp Lab</h3>
          <p className="mt-4 max-w-xl text-[0.975rem] leading-relaxed text-muted">
            A verification-first lab log for Linux and container fundamentals. A module is closed
            only after its commands, output and failure modes are recorded and committed.
          </p>
        </div>
        <div className="lg:col-span-5 lg:pt-1">
          <p className="prose-body max-w-md">
            Container tutorials are easy to follow and easy to forget. The lab exists so that later
            infrastructure work rests on a written record of what was actually executed — including
            the parts that did not work the first time.
          </p>
        </div>
      </div>

      <div className="mt-10 border border-line">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
            Module ledger
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            2 of 7 complete
          </span>
        </div>
        <table className="w-full text-left">
          <caption className="sr-only">Bootcamp Lab modules and their verification status</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="label-cell px-4 py-2.5 font-normal sm:px-5">
                No.
              </th>
              <th scope="col" className="label-cell px-4 py-2.5 font-normal sm:px-5">
                Focus
              </th>
              <th scope="col" className="label-cell px-4 py-2.5 text-right font-normal sm:px-5">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {MODULES.map((module) => {
              const complete = module.status === "Complete";
              return (
                <tr key={module.index} className="border-b border-line last:border-b-0">
                  <td className="px-4 py-3.5 font-mono text-[11px] text-faint sm:px-5">{module.index}</td>
                  <td className="px-4 py-3.5 text-[13px] text-muted sm:px-5">{module.focus}</td>
                  <td className="px-4 py-3.5 text-right sm:px-5">
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] ${
                        complete ? "text-accent-soft" : "text-faint"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${complete ? "bg-accent" : "border border-faint"}`}
                      />
                      {module.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
        <Field label="Environment">
          <p>Ubuntu 24.04 LTS on WSL2, Docker Desktop with Compose, Python 3.12 and Git.</p>
          <p className="font-mono text-[11px] leading-relaxed text-faint">
            Host networking behaviour under WSL2 is documented with the results rather than assumed to
            match native Linux.
          </p>
        </Field>
        <Field label="What a module records">
          <p>
            Objective, environment, commands, observed output, explanation, failure modes, cleanup,
            and the commit that closes it. The entry is the deliverable — not a screenshot of success.
          </p>
        </Field>
        <Field label="Engineering decisions">
          <Decisions
            items={[
              "Completion requires verification and a commit.",
              "Planned modules are labelled planned, in the repository and here.",
              "Reproduction steps are written for a fresh machine, not for the one it ran on.",
            ]}
          />
        </Field>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <h4 className="label-cell">Stack</h4>
          <div className="mt-3">
            <Stack items={["Ubuntu 24.04", "WSL2", "Docker", "Compose", "Python", "Bash", "Git"]} />
          </div>
        </div>
        <div className="md:col-span-8">
          <Limits>
            Two of seven modules are complete; the remaining five are planned and stated as such. This
            is a learning log kept to a professional standard, not a body of production work — the
            value is in the record, and the record is partial.
          </Limits>
        </div>
      </div>
    </article>
  );
}

/* ── 04 · AWS VPC ───────────────────────────────────────────── */

const RESOURCES = [
  { label: "Network", value: "One VPC with public and private subnets" },
  { label: "Egress", value: "Internet gateway and explicit route table association" },
  { label: "Compute", value: "EC2 instances for the web and application tiers" },
  { label: "Policy", value: "A security group per tier, defining reachability" },
  { label: "Definition", value: "Terraform — main.tf with a committed provider lock file" },
  { label: "State", value: "Local state, excluded from version control" },
];

function VpcProject() {
  return (
    <article className="project-block" id="vpc">
      <ProjectMeta index="04" context="Cloud infrastructure · coursework" year="2025" />

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h3 className="project-title">Two-tier VPC, in Terraform</h3>
          <p className="mt-4 text-[0.975rem] leading-relaxed text-muted">
            A segmented AWS network described as code: subnets, gateway, routes, compute and security
            groups in one reviewable graph.
          </p>
          <p className="prose-body mt-6">
            Console-built infrastructure is unrepeatable and hard to review. Rebuilding the lab as code
            made the topology something that could be read, diffed and recreated — and put the boundary
            between the public web tier and the private application tier in a single place.
          </p>

          <div className="mt-8">
            <Field label="Engineering decisions">
              <Decisions
                items={[
                  "Everything in code, including route table associations — a subnet without its route is an incomplete definition.",
                  "Security groups define reachability between tiers instead of a wide CIDR range.",
                  "Provider versions pinned in the lock file so a plan is reproducible months later.",
                  "State excluded from Git: it contains resource identifiers and belongs behind a backend.",
                ]}
              />
            </Field>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <VpcTopology />
        </div>
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Field label="Implementation">
            <Bullets
              items={[
                "main.tf defines the VPC, both subnets, the internet gateway, route table associations, EC2 instances and security groups.",
                "terraform init, validate, plan and apply used as the change loop, reading the plan before applying it.",
                "Web tier in the public subnet; application tier in the private subnet with no direct path from the internet.",
                "The lab also covered three-tier patterns and container deployment targets in the same course.",
              ]}
            />
          </Field>
        </div>

        <div className="md:col-span-7">
          <h4 className="label-cell">Resource inventory</h4>
          <dl className="mt-3">
            {RESOURCES.map((resource) => (
              <div
                key={resource.label}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3 last:border-b-0"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                  {resource.label}
                </dt>
                <dd className="text-[12.5px] leading-relaxed text-muted">{resource.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <h4 className="label-cell">Stack</h4>
          <div className="mt-3">
            <Stack items={["AWS", "Terraform", "VPC", "EC2", "Security groups", "Route tables"]} />
          </div>
        </div>
        <div className="md:col-span-8">
          <Limits>
            A coursework lab, not a production landing zone: no remote state backend, no CI pipeline,
            and no redundancy across availability zones. The configuration is archived privately and
            was not re-applied for this portfolio, so the diagram is a reconstruction from the code
            rather than a live account.
          </Limits>
        </div>
      </div>
    </article>
  );
}

function DeploymentProject() {
  return (
    <article className="project-block" id="aws-devops-lab">
      <ProjectMeta index="01" context="Cloud infrastructure · delivery lab" year="2026" repo={AWS_REPO} />
      <h3 className="project-title mt-8">AWS three-tier deployment lab</h3>
      <p className="prose-body mt-4 max-w-3xl">
        A Flask service and PostgreSQL database behind Nginx locally, with Terraform definitions for an AWS
        application load balancer, private ECS tasks and private RDS.
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Field label="Delivery and verification">
          <Bullets items={[
            "GitHub Actions checks Terraform and runs a Compose integration test through Ansible.",
            "A Jenkins pipeline exercises the local deployment, health checks and container network isolation.",
            "Three Flask unit tests and one mocked Terraform architecture test passed at the documented baseline.",
          ]} />
        </Field>
        <Field label="Architecture and scope">
          <p>The AWS topology is validated with a mocked plan. A separate LocalStack workflow exercises an S3 release manifest.</p>
          <a className="link-underline text-accent-soft" href={AWS_REPO + "#architecture"}>
            Architecture diagrams and reproducible commands
          </a>
        </Field>
      </div>
    </article>
  );
}

function AftershockProject() {
  return (
    <article className="project-block" id="aftershock">
      <ProjectMeta index="02" context="Infrastructure security · CI policy" year="2026" repo={AFTERSHOCK_REPO} />
      <h3 className="project-title mt-8">Aftershock</h3>
      <p className="prose-body mt-4 max-w-3xl">
        An offline Terraform plan analyzer that flags exposure, permission risks and destructive changes
        before they reach a deployment. It traces infrastructure dependencies and supports a configurable severity gate.
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Field label="Engineering choices">
          <p>The TypeScript tool analyzes plan JSON and runs offline. GitHub Actions can surface findings and gate a pull request.</p>
        </Field>
        <Field label="Demonstration">
          <a className="link-underline text-accent-soft" href={AFTERSHOCK_REPO + "#readme"}>Usage, sample reports and CI instructions</a>
        </Field>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="border-t border-line py-20 sm:py-24">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Selected work"
          title="Selected engineering projects"
          intro="Cloud infrastructure, security tooling, container networking and applied research. Each project includes its scope and supporting evidence."
        />

        <div className="mt-14">
          <DeploymentProject />
          <AftershockProject />
          <CampusNotesProject />
          <VpcProject />
          <BootcampProject />
          <SolarProject />
        </div>
      </div>
    </section>
  );
}
