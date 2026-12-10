import aiReceptionistImg from '../images/AI_receptionist.png'

export const projects = [
  {
    id: 1,
    title: "Logistics Records API",
    businessProblem: "Shipment records are audit-heavy: every change needs to be attributable and tamper-evident, and access has to be limited to the right organization and role.",
    impacts: [
      { label: "Access control", value: "Organization-scoped, role-based" },
      { label: "Audit trail", value: "Transactional, hash-linked events" },
      { label: "Schema changes", value: "Alembic migrations" },
    ],
    description: "Built organization-scoped, role-based shipment endpoints with transactional, hash-linked audit events and Alembic migrations.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Alembic"],
  },
  {
    id: 2,
    title: "Real-Time AI Voice Receptionist (Lead Reception)",
    businessProblem: "Small teams and solo practitioners miss calls after hours and during focus time, losing leads and frustrating callers.",
    impacts: [
      { label: "Voice", value: "Twilio + ElevenLabs over WebSockets" },
      { label: "Call data", value: "Transcripts persisted" },
      { label: "Leads", value: "Structured details extracted" },
      { label: "Follow-up", value: "SMS and email notifications" },
    ],
    description: "Integrated Twilio and ElevenLabs through a WebSocket media endpoint; persisted transcripts and extracted structured lead details, triggering SMS and email notifications.",
    technologies: ["TypeScript", "Fastify", "PostgreSQL", "Twilio", "ElevenLabs", "WebSockets"],
    image: aiReceptionistImg,
    liveUrl: "https://www.loom.com/share/d3ce82de65b344099e9c01efaed7de38",
  },
  {
    id: 3,
    title: "Jarvis, Personal AI Agent & Automation Platform",
    businessProblem: "Built for my own daily use: an assistant that tracks tasks and deadlines and changes state only with human approval.",
    impacts: [
      { label: "State changes", value: "Human-approved" },
      { label: "Reliability", value: "Bounded retries, provider failover" },
      { label: "Observability", value: "Request-outcome logging" },
      { label: "Context Relay", value: "Remote MCP server on Cloudflare Workers" },
    ],
    description: "LLM clients, task and deadline tracking, structured tool interfaces and human-approved state changes; atomic state writes, locked history appends, bounded retries, provider failover and request-outcome logging. The Context Relay is a remote MCP server on Cloudflare Workers that gives Claude.ai and ChatGPT Projects an allowlisted Jarvis context brief and queues proposed updates, which the VPS pulls outbound-only.",
    technologies: ["Python", "TypeScript", "MCP", "Cloudflare Workers"],
  },
  {
    id: 4,
    title: "Self-Hosted Automation Infrastructure",
    businessProblem: "Personal automation services need to run reliably without exposing them publicly, and changes need to be checked before they ship.",
    impacts: [
      { label: "Hosting", value: "Private VPS" },
      { label: "Quality gates", value: "Automated testing and security gates" },
      { label: "Monitoring", value: "Service-health checks" },
      { label: "Access", value: "Secure cross-device connectivity" },
    ],
    description: "Private VPS hosting automation services with automated testing and security gates, service-health checks and secure cross-device connectivity.",
    technologies: ["Linux", "Docker", "GitHub Actions"],
  },
  {
    id: 5,
    title: "HyperOS 4 Debloat & Push-Notification Guide",
    businessProblem: "Debloating a Xiaomi phone often means rooting or unlocking the bootloader, and aggressive background-app limits can break push notifications.",
    impacts: [
      { label: "Debloat", value: "No root, no bootloader unlock" },
      { label: "Push notifications", value: "Reliable FCM on the Xiaomi 18 Pro" },
      { label: "Fixes", value: "Field-measured, with undo steps" },
    ],
    description: "A step-by-step guide to debloating HyperOS 4 without root or a bootloader unlock, plus a push-notification guide for the Xiaomi 18 Pro. Fixes are field-measured and each comes with undo steps.",
    technologies: ["adb", "Shizuku", "Tasker", "Bash"],
    repoUrl: "https://github.com/Acevortic/hyperos4-guide",
  },
]
