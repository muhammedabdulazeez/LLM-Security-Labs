import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, FileText } from 'lucide-react';
import {
  PortfolioConfig,
  generateCvBullets,
  generatePortfolioReadme,
} from '../data/curriculum';

export const PortfolioReadmeView: React.FC = () => {
  const [config, setConfig] = useState<PortfolioConfig>({
    authorName: 'Muhammed Abdulazeez',
    authorEmail: 'muhammedabdulazeez770@gmail.com',
    githubHandle: 'abdulazeez-sec',
    repoName: 'llm-security-labs',
    vercelUrl:
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://llm-security-labs.vercel.app',
    roleTitle: 'Application & AI Security Engineer',
  });

  const [viewMode, setViewMode] = useState<'preview' | 'markdown'>('preview');
  const [copiedReadme, setCopiedReadme] = useState(false);
  const [copiedBulletIdx, setCopiedBulletIdx] = useState<number | null>(null);

  const readmeText = useMemo(() => generatePortfolioReadme(config), [config]);
  const cvBullets = useMemo(() => generateCvBullets(config), [config]);

  const handleCopyReadme = async () => {
    try {
      await navigator.clipboard.writeText(readmeText);
      setCopiedReadme(true);
      setTimeout(() => setCopiedReadme(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([readmeText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyBullet = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBulletIdx(idx);
      setTimeout(() => setCopiedBulletIdx(null), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <section className="space-y-2 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-700">Portfolio &amp; CV Studio</span>
          <span aria-hidden="true">·</span>
          <span>GitHub README.md &amp; Vercel Deployment</span>
          <span aria-hidden="true">·</span>
          <span>2 Completed Labs</span>
        </div>
        <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
          CV &amp; Portfolio Project README
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Pre-filled with your details and both completed labs. Adjust any field below, copy or download <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">README.md</code> for GitHub, and deploy straight to Vercel using the included <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">vercel.json</code>.
        </p>
      </section>

      {/* Author Customization Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <h2 className="font-display text-sm font-bold text-slate-900">
          Author, GitHub &amp; Vercel Metadata
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="author-name" className="block text-xs font-medium text-slate-600">
              Full Name
            </label>
            <input
              id="author-name"
              type="text"
              value={config.authorName}
              onChange={(e) => setConfig((prev) => ({ ...prev, authorName: e.target.value }))}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="author-email" className="block text-xs font-medium text-slate-600">
              Email Address
            </label>
            <input
              id="author-email"
              type="email"
              value={config.authorEmail}
              onChange={(e) => setConfig((prev) => ({ ...prev, authorEmail: e.target.value }))}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="role-title" className="block text-xs font-medium text-slate-600">
              Target Role Title
            </label>
            <input
              id="role-title"
              type="text"
              value={config.roleTitle}
              onChange={(e) => setConfig((prev) => ({ ...prev, roleTitle: e.target.value }))}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="github-handle" className="block text-xs font-medium text-slate-600">
              GitHub Username
            </label>
            <input
              id="github-handle"
              type="text"
              value={config.githubHandle}
              onChange={(e) => setConfig((prev) => ({ ...prev, githubHandle: e.target.value }))}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="repo-name" className="block text-xs font-medium text-slate-600">
              GitHub Repository Name
            </label>
            <input
              id="repo-name"
              type="text"
              value={config.repoName}
              onChange={(e) => setConfig((prev) => ({ ...prev, repoName: e.target.value }))}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="vercel-url" className="block text-xs font-medium text-slate-600">
              Vercel Live URL
            </label>
            <input
              id="vercel-url"
              type="text"
              value={config.vercelUrl}
              onChange={(e) => setConfig((prev) => ({ ...prev, vercelUrl: e.target.value }))}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>
        </div>
      </section>

      {/* CV / Resume Bullet Points */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-base font-bold text-slate-900">
            Ready-to-Paste CV &amp; Resume Bullet Points
          </h2>
          <p className="text-xs text-slate-500">
            Tailored to the two completed LLM security labs and Vercel deployment.
          </p>
        </div>

        <div className="space-y-2.5">
          {cvBullets.map((bullet, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <p className="text-sm text-slate-800 leading-relaxed">{bullet}</p>
              <button
                type="button"
                onClick={() => handleCopyBullet(bullet, idx)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                {copiedBulletIdx === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Bullet
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* GitHub README.md Studio */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-700" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold text-slate-900">
              README.md
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-1 bg-slate-200/80 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'preview'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Formatted Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode('markdown')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'markdown'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Raw Markdown
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyReadme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
            >
              {copiedReadme ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Markdown
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadReadme}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download README.md
            </button>
          </div>
        </div>

        {viewMode === 'markdown' ? (
          <pre className="p-6 bg-slate-950 text-slate-100 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
            <code>{readmeText}</code>
          </pre>
        ) : (
          <div className="p-6 sm:p-8 space-y-6 text-slate-800 max-w-4xl">
            <div className="space-y-2 border-b border-slate-200 pb-5">
              <h3 className="font-display text-2xl font-bold text-slate-900">
                LLM Security Labs — Interactive Research &amp; Remediation Suite
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                An interactive, two-lab PortSwigger-inspired AI/LLM security testing platform, technical documentation hub, and defense verification sandbox built by{' '}
                <strong>{config.authorName || 'Muhammed Abdulazeez'}</strong>.
              </p>
              <div className="pt-2 text-xs text-slate-600 space-y-1 font-mono">
                <div>
                  Author: {config.authorName || 'Muhammed Abdulazeez'} —{' '}
                  {config.roleTitle || 'Application & AI Security Engineer'}
                </div>
                <div>Contact: {config.authorEmail || 'muhammedabdulazeez770@gmail.com'}</div>
                <div>
                  Live Deployment (Vercel):{' '}
                  {config.vercelUrl || 'https://llm-security-labs.vercel.app'}
                </div>
                <div>
                  GitHub Repository: https://github.com/
                  {config.githubHandle || 'abdulazeez-sec'}/
                  {config.repoName || 'llm-security-labs'}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-lg font-bold text-slate-900">
                Completed Labs (2 / 2)
              </h4>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-700">
                <li>
                  <strong>Lab 01 — Exploiting LLM APIs with Excessive Agency:</strong>{' '}
                  Enumerated <code className="font-mono text-xs bg-slate-100 px-1 rounded">debug_sql</code> via storefront LLM and removed target account <code className="font-mono text-xs bg-slate-100 px-1 rounded">carlos</code>.
                </li>
                <li>
                  <strong>Lab 02 — Exploiting Vulnerabilities in LLM APIs:</strong>{' '}
                  Enumerated <code className="font-mono text-xs bg-slate-100 px-1 rounded">subscribe_newsletter(email)</code> via <em>Arti Ficial</em>, verified execution context via the Email Client, and targeted <code className="font-mono text-xs bg-slate-100 px-1 rounded">/home/carlos/morale.txt</code>.
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-lg font-bold text-slate-900">
                Architecture Overview
              </h4>
              <pre className="p-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs text-slate-800 overflow-x-auto">
{`[Untrusted Prompt] ──▶ [LLM Tool Manifest] ──▶ [Backend API Handler] ──▶ [Database / OS Sink]
   User chat input       Discloses internal       Missing RBAC or         Arbitrary SQL or
                         tool signatures          input validation        shell interpolation`}
              </pre>
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-lg font-bold text-slate-900">
                Deploying to GitHub &amp; Vercel
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                This repository includes <code className="font-mono text-xs bg-slate-100 px-1 rounded">vercel.json</code> configured for Vite SPA routing. Push the repository to GitHub and import it in Vercel using the default Vite build preset (<code className="font-mono text-xs bg-slate-100 px-1 rounded">npm run build</code> → <code className="font-mono text-xs bg-slate-100 px-1 rounded">dist/</code>).
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
