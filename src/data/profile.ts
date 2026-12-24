export const person = {
  name: "Syed Muneeb Ahmed",
  initials: "SMA",
  role: "Cloud, DevOps & DevSecOps Engineer",
  tagline: "I engineer verifiable cloud infrastructure, automated CI/CD gates, and resilient security systems.",
  location: "Islamabad, Pakistan",
  timezone: "UTC+5",
  email: "muneebahmed7class@gmail.com",
  github: "https://github.com/thegreatmuneebahmed",
  linkedin: "https://www.linkedin.com/in/syed-muneeb-ahmed9176/",
  education: {
    institution: "FAST-NUCES",
    degree: "BS in Computer Science",
    period: "2022 – 2026",
    coursework: [
      "DevOps & Containers",
      "Cloud Computing",
      "Network & Information Security",
      "Artificial Intelligence (AI2002)",
      "Parallel & Distributed Computing",
    ],
  },
} as const;

export const metricsStrip = [
  { value: "6", label: "Public Verified Systems" },
  { value: "28", label: "Terraform IaC Risk Rules" },
  { value: "5", label: "Verified Security Certs" },
  { value: "100%", label: "CI-Tested Flagships" },
] as const;

export const consoleTabs = [
  {
    id: "aftershock",
    command: "aftershock scan plan.json --fail-on high",
    title: "IaC Security Gate",
    lines: [
      { kind: "info", text: "[aftershock] Loading Terraform plan graph (14 resources, 28 rules)..." },
      { kind: "warn", text: "  HIGH  aws_security_group.web   ingress 0.0.0.0/0 on port 22" },
      { kind: "warn", text: "  HIGH  aws_iam_policy.worker    wildcard Action='*' on Resource='*'" },
      { kind: "ok", text: "  PASS  aws_db_instance.primary  private subnet only, no public IP" },
      { kind: "err", text: "[gate] Blocked PR merge: 2 HIGH findings exceed severity threshold." },
    ],
  },
  {
    id: "campusnotes",
    command: "docker compose stop mongo && curl -i localhost:8080/ready",
    title: "Outage Recovery",
    lines: [
      { kind: "info", text: "[campusnotes] Isolated networks: edge_net | app_net | data_net" },
      { kind: "warn", text: "  HTTP/1.1 503 Service Unavailable -> {\"db\":\"disconnected\",\"api\":\"alive\"}" },
      { kind: "info", text: "$ docker compose start mongo && curl -i localhost:8080/ready" },
      { kind: "ok", text: "  HTTP/1.1 200 OK -> {\"db\":\"ready\",\"persisted_notes\":1}" },
      { kind: "ok", text: "[verify] Edge->Mongo TCP probe: BLOCKED (isolated as designed)." },
    ],
  },
  {
    id: "oppbridge",
    command: "oppbridge check-url http://hec-guaranteed-scholarship.xyz/urgent-fee",
    title: "Phishing Shield",
    lines: [
      { kind: "info", text: "[oppbridge] Analyzing URL heuristics & domain reputation..." },
      { kind: "err", text: "  RISK: HIGH (100/100)" },
      { kind: "warn", text: "  • Unencrypted HTTP + high-abuse .xyz TLD" },
      { kind: "warn", text: "  • Impersonates official scholarship portal + 'urgent-fee' scam keyword" },
      { kind: "ok", text: "[api] Logged to /api/impact — student protected before entering data." },
    ],
  },
  {
    id: "whoami",
    command: "whoami --profile --verified",
    title: "Engineer Profile",
    lines: [
      { kind: "ok", text: "  Name      : Syed Muneeb Ahmed (BS CS, FAST-NUCES 2022-2026)" },
      { kind: "info", text: "  Tracks    : DevSecOps | Cloud Security | DevOps | Cloud Engineering" },
      { kind: "info", text: "  Core Stack: AWS, Terraform, Docker, GitHub Actions, Jenkins, Ansible, Linux" },
      { kind: "info", text: "  Languages : Python, TypeScript, Node.js, Flask, FastAPI, SQL" },
      { kind: "ok", text: "  Contact   : muneebahmed7class@gmail.com (Islamabad / Remote)" },
    ],
  },
] as const;

export type ProjectCategory = "All" | "DevSecOps & Security" | "Cloud & DevOps" | "Social Impact" | "AI & Research";

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  repo: string;
  highlight: string;
  summary: string;
  stack: string[];
  proofPoints: string[];
}

export const projects: ProjectItem[] = [
  {
    id: "aftershock",
    name: "Aftershock",
    subtitle: "Offline Terraform Plan Risk & Blast-Radius Gate",
    category: "DevSecOps & Security",
    year: "2026",
    repo: "https://github.com/thegreatmuneebahmed/aftershock",
    highlight: "28 IaC Security Checks · CodeQL & CI Passing",
    summary:
      "Deterministic TypeScript static analyzer that parses Terraform plan JSON offline—flagging public exposure, excessive IAM privileges, and destructive changes across resource dependency graphs before apply.",
    stack: ["TypeScript", "Terraform", "GitHub Actions", "CodeQL", "IaC Security"],
    proofPoints: [
      "Runs 28 deterministic security & blast-radius checks with zero live cloud state access.",
      "Integrates as a GitHub Actions PR gate with configurable severity thresholds.",
      "Licensed under MIT with passing CI and CodeQL security workflows.",
    ],
  },
  {
    id: "campusnotes",
    name: "CampusNotes v1.0",
    subtitle: "Multi-Network Container Isolation & Outage Recovery Lab",
    category: "Cloud & DevOps",
    year: "2026",
    repo: "https://github.com/thegreatmuneebahmed/campusnotes",
    highlight: "5 Services · 3 Isolated Networks · CI Outage Drill",
    summary:
      "Five-service Docker Compose application architected with segmented edge, application, and data networks so MongoDB is unreachable from public tiers and survives live dependency outages cleanly.",
    stack: ["Docker Compose", "Node.js", "MongoDB", "Nginx", "GitHub Actions"],
    proofPoints: [
      "Zero exposed host database ports; API-scoped database connectivity verified via TCP probes.",
      "Automated GitHub Actions workflow stops MongoDB, confirms 503 readiness, restarts DB, and verifies persistence.",
      "Enforces input validation and read-only admin UI boundaries.",
    ],
  },
  {
    id: "aws-three-tier",
    name: "AWS Three-Tier DevOps Lab",
    subtitle: "Terraform AWS Topology + Multi-Tool CI/CD Pipeline",
    category: "Cloud & DevOps",
    year: "2026",
    repo: "https://github.com/thegreatmuneebahmed/aws-three-tier-devops-lab",
    highlight: "Terraform · Jenkins · Ansible · LocalStack · GitHub Actions",
    summary:
      "End-to-end cloud infrastructure and delivery lab combining Terraform AWS definitions (public ALB, private ECS Fargate, private PostgreSQL) with a local Nginx/Flask/PostgreSQL Compose stack.",
    stack: ["AWS", "Terraform", "Jenkins", "Ansible", "LocalStack", "Flask", "PostgreSQL"],
    proofPoints: [
      "Verified AWS three-tier architecture with automated mocked Terraform plan tests.",
      "Automated delivery through GitHub Actions, Ansible Compose validation, and Jenkins smoke-test pipelines.",
      "Includes LocalStack S3 release-manifest exercise and Flask health/readiness unit tests.",
    ],
  },
  {
    id: "oppbridge",
    name: "OppBridge",
    subtitle: "Verified Student Opportunities & Phishing Scam Shield",
    category: "Social Impact",
    year: "2026",
    repo: "https://github.com/thegreatmuneebahmed/oppbridge",
    highlight: "Full-Stack Security · Auth & RBAC · Docker & CI Passing",
    summary:
      "Zero-dependency Python & SQLite social-impact web app helping students discover verified free scholarships and certifications while analyzing suspicious links for scholarship-fee phishing scams.",
    stack: ["Python", "SQLite", "PBKDF2/HMAC Auth", "RBAC", "Docker", "GitHub Actions"],
    proofPoints: [
      "Salted PBKDF2-HMAC-SHA256 password hashing and signed HMAC-SHA256 bearer tokens with student/moderator RBAC.",
      "Deterministic URL analyzer flags HTTP links, raw IPs, high-abuse TLDs, and lookalike scholarship portals.",
      "Non-root Docker image + automated integration tests passing in GitHub Actions.",
    ],
  },
  {
    id: "solar-sensing",
    name: "Solar Sensing (FYP)",
    subtitle: "Geospatial Rooftop Solar Mapping from Satellite Imagery",
    category: "AI & Research",
    year: "2025–2026",
    repo: "https://github.com/thegreatmuneebahmed/fyp-solar-sensing",
    highlight: "1,275 Annotated Patches · 83.19% Mask mAP @ IoU 0.50",
    summary:
      "Three-member BS Final Year Project tracking rooftop solar adoption across Hayatabad (2021–2025) using multi-year satellite imagery, YOLO11/Mask R-CNN/U-Net segmentation, and a Flask + React verification UI.",
    stack: ["Python", "PyTorch", "YOLO11", "Mask R-CNN", "U-Net", "Flask", "React/TS"],
    proofPoints: [
      "Curated and annotated 1,275 high-resolution satellite patches in COCO and YOLO formats.",
      "Team's YOLO11 segmentation model achieved 83.19% validation mask mAP at IoU 0.50.",
      "Built Flask + React/TypeScript SolarSight UI for side-by-side inference verification.",
    ],
  },
  {
    id: "bootcamp-sentinel",
    name: "Bootcamp Lab & Security Research",
    subtitle: "Linux/Container Networking + SentinelAI Phishing Classifier",
    category: "DevSecOps & Security",
    year: "2025–2026",
    repo: "https://github.com/thegreatmuneebahmed/bootcamp-lab",
    highlight: "FastAPI Phishing ML · Tiny-GPT2 Leakage · Linux/Docker Labs",
    summary:
      "Reproducible Linux, Docker bridge networking, and DNS isolation engineering logs paired with SentinelAI (FastAPI phishing URL classifier + browser extension) and a controlled Tiny-GPT2 synthetic credential leakage study.",
    stack: ["Linux", "Docker", "FastAPI", "scikit-learn", "PyTorch", "Wireshark", "OpenSSL"],
    proofPoints: [
      "Documented live container DNS resolution, port isolation, and named-volume persistence checks.",
      "Served SentinelAI phishing URL classification via FastAPI and evaluated on held-out test data.",
      "Measured synthetic credential memorization risks in fine-tuned Tiny-GPT2 under controlled prompts.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Cloud & Infrastructure as Code",
    items: ["AWS VPC & IAM", "ECS Fargate & EC2", "RDS & S3", "Terraform", "LocalStack", "Security Groups"],
  },
  {
    title: "DevOps & Delivery Pipelines",
    items: ["Docker & Compose", "GitHub Actions", "Jenkins", "Ansible", "Kubernetes (Fundamentals)", "Linux & Nginx"],
  },
  {
    title: "Cybersecurity & DevSecOps",
    items: ["IaC Risk Scanning", "Network Segmentation", "Wireshark & OpenSSL", "TCP/IP Testing", "CodeQL", "Auth & RBAC"],
  },
  {
    title: "Engineering, Data & AI",
    items: ["Python", "TypeScript", "FastAPI & Flask", "Node.js & React", "PostgreSQL & MongoDB", "PyTorch & YOLO11"],
  },
] as const;

export const certifications = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "April 2026",
    credentialId: "Verified Badge · 86/100 Advanced Learner",
  },
  {
    title: "Introduction to Penetration Testing",
    issuer: "Security Blue Team",
    issued: "April 2026",
    credentialId: "ID: 553600813",
  },
  {
    title: "SQL Injection Attacks",
    issuer: "CodeRed (EC-Council)",
    issued: "April 2026",
    credentialId: "ID: 494233",
  },
  {
    title: "Cisco LABS Crash Course",
    issuer: "CodeRed (EC-Council)",
    issued: "April 2026",
    credentialId: "ID: 494227",
  },
  {
    title: "Mental Health in Cybersecurity",
    issuer: "Security Blue Team",
    issued: "April 2026",
    credentialId: "ID: 897571226",
  },
] as const;
