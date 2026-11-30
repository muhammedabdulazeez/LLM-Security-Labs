# LLM Security Labs — Interactive Research & Remediation Suite

An interactive, two-lab PortSwigger-inspired AI/LLM security testing platform, technical documentation hub, and defense verification sandbox built by **Muhammed Abdulazeez**.

> **Author:** Muhammed Abdulazeez — Application & AI Security Engineer  
> **Contact:** muhammedabdulazeez770@gmail.com  
> **Live Deployment (Vercel):** Ready to deploy via `vercel.json`

---

## Completed Labs (2 / 2)

| Lab | Title | Vulnerability Class | Target & Outcome |
| :--- | :--- | :--- | :--- |
| **Lab 01** | Exploiting LLM APIs with Excessive Agency | OWASP LLM06:2025 · CWE-250 / CWE-89 | Enumerated `debug_sql` via storefront LLM and removed target account `carlos` |
| **Lab 02** | Exploiting Vulnerabilities in LLM APIs | OWASP LLM06:2025 · CWE-78 (OS Command Injection) | Enumerated `subscribe_newsletter(email)` via *Arti Ficial*, confirmed `carlos` execution context via Email Client, and targeted `/home/carlos/morale.txt` |

---

## Architecture Overview

```
[Untrusted Prompt] ──▶ [LLM Tool Manifest] ──▶ [Backend API Handler] ──▶ [Database / OS Sink]
   User chat input       Discloses internal       Missing RBAC or         Arbitrary SQL or
                         tool signatures          input validation        shell interpolation
```

### Key Security Takeaways Demonstrated
1. **Excessive Agency (Lab 01):** Exposing internal debugging tools (`debug_sql`) to public-facing LLM sessions turns the model into a confused deputy with DBA-level database access.
2. **Unsafe LLM API Sinks (Lab 02):** Even when an LLM only has access to seemingly harmless APIs like a newsletter subscription endpoint, interpolating model-forwarded parameters into shell commands enables server-side command execution.
3. **Defense-in-Depth Toggle:** Both interactive labs include a live **Hardened Fix** switch demonstrating tool allowlisting, least-privilege read-only database roles, strict RFC-5322 regex validation, and native parameterized SDKs.

---

## Platform Features

- **Dual Interactive Lab Sandbox:** Run both Lab 01 (*Meridian Goods*) and Lab 02 (*Arti Ficial*) directly in the browser with real-time **Backend AI Logs**, **Live SQLite Database Viewer**, **Simulated Email Client**, and **Host Filesystem Inspector**.
- **Interactive Architecture & Trust-Boundary Explorer:** Click through each pipeline stage to inspect trust failures and launch stage payloads directly into the sandbox.
- **Vulnerable vs. Hardened Code Diffs:** Side-by-side TypeScript implementations comparing insecure patterns against production remediations.
- **Lab Reports & Walkthrough Evidence:** Documented methodology and captured lab verification screenshots.
- **CV & Portfolio README Studio:** Built-in Markdown exporter and resume bullet generator.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Simulation Engine:** Deterministic in-memory SQL evaluator, shell-sink simulator, email inbox, and tool-call tracer
- **Hosting:** Vercel (`vercel.json` SPA routing included)

---

## Deploying to GitHub & Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Add two-lab LLM security research platform and documentation"
git branch -M main
git remote add origin https://github.com/<your-github-handle>/llm-security-labs.git
git push -u origin main
```

### 2. Deploy on Vercel
- Import the repository in [Vercel](https://vercel.com/new).
- Framework Preset: **Vite** (`npm run build` -> `dist/`, SPA routing preconfigured via `vercel.json`).
- Click **Deploy** — zero environment variables required.

### 3. Local Development
```bash
npm install
npm run dev
```

---

*Built by Muhammed Abdulazeez (muhammedabdulazeez770@gmail.com) for Application Security & AI Security portfolio demonstration.*
