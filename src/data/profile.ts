export const person = {
  name: "Syed Muneeb Ahmed",
  firstLine: "Syed Muneeb",
  secondLine: "Ahmed",
  positioning:
    "Cloud infrastructure · DevOps · Cybersecurity · Applied machine learning",
  location: "Pakistan",
  timezone: "UTC+5",
  github: "https://github.com/thegreatmuneebahmed",
  linkedin: "https://www.linkedin.com/in/syed-muneeb-ahmed9176/",
  intro:
    "I build infrastructure that can be explained: segmented cloud networks, containerised services, and computer-vision pipelines trained on real geospatial data. The work starts with a boundary — what a system is allowed to reach — and ends with evidence that it behaves that way.",
} as const;

export const facts = [
  { label: "Based in", value: "Pakistan · UTC+5" },
  { label: "Education", value: "BS Computer Science, FAST-NUCES (Batch 2022)" },
  { label: "Focus", value: "Cloud infrastructure, container platforms, applied computer vision" },
  { label: "Working files", value: "GitHub · LinkedIn" },
] as const;

export const expertise = [
  {
    index: "01",
    domain: "Cloud & infrastructure",
    note: "Declarative networks with explicit trust boundaries — Terraform instead of console clicks.",
    technologies: ["AWS", "Terraform", "VPC", "EC2", "Security groups", "Route tables"],
  },
  {
    index: "02",
    domain: "DevOps & systems",
    note: "Container lifecycles, bridge networks and cluster workloads on Linux.",
    technologies: ["Docker", "Kubernetes", "Minikube", "Docker Compose", "Linux", "Nginx"],
  },
  {
    index: "03",
    domain: "Cybersecurity & networking",
    note: "Subnetting, PKI, reconnaissance and packet-level inspection.",
    technologies: ["Networking", "OpenSSL", "Wireshark", "Amass", "OSINT", "Packet Tracer"],
  },
  {
    index: "04",
    domain: "AI & computer vision",
    note: "Segmentation models trained, compared and evaluated on a curated geospatial dataset.",
    technologies: ["PyTorch", "YOLOv11-seg", "Mask R-CNN", "U-Net", "OpenCV", "Roboflow"],
  },
  {
    index: "05",
    domain: "Software engineering",
    note: "Typed frontends, REST backends, and systems-level C/C++.",
    technologies: ["Python", "C / C++", "TypeScript", "React", "Flask", "Node.js"],
  },
  {
    index: "06",
    domain: "Data & storage",
    note: "Relational and document stores; stateful workloads backed by persistent volumes.",
    technologies: ["MongoDB", "SQL", "REST APIs", "JSON / KML", "StatefulSets", "Named volumes"],
  },
] as const;

export const principles = [
  {
    index: "01",
    title: "Ground before building",
    body: "Start from constraints, the current state and what is explicitly out of scope. Most infrastructure mistakes are scope mistakes that were never written down.",
  },
  {
    index: "02",
    title: "Isolate and implement",
    body: "Separate subnets, separate bridge networks, separate services. A boundary that is drawn in the design is one that can be enforced by the platform.",
  },
  {
    index: "03",
    title: "Verify with evidence",
    body: "A claim is only real when it is reproducible. Record the command, the output and the environment, then compare results on defined splits rather than impressions.",
  },
  {
    index: "04",
    title: "Document honestly",
    body: "Write down what did not work, what is planned rather than complete, and where the model or configuration stops being valid. An accurate boundary is more useful than an inflated claim.",
  },
] as const;
