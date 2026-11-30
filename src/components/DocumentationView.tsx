import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Play, ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  ARCHITECTURE_NODES_LAB1,
  ARCHITECTURE_NODES_LAB2,
  HARDENED_CODE_LAB1,
  HARDENED_CODE_LAB2,
  VULNERABLE_CODE_LAB1,
  VULNERABLE_CODE_LAB2,
} from '../data/curriculum';
import { LabId } from '../engine/labSimulator';

interface DocumentationViewProps {
  onRunPayloadInLab: (lab: LabId, payload: string) => void;
  onOpenLab: (lab: LabId) => void;
}

export const DocumentationView: React.FC<DocumentationViewProps> = ({
  onRunPayloadInLab,
  onOpenLab,
}) => {
  const [docLab, setDocLab] = useState<LabId>('lab1');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('api');
  const [codeMode, setCodeMode] = useState<'vulnerable' | 'hardened'>('vulnerable');
  const [copiedCode, setCopiedCode] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const nodes = docLab === 'lab1' ? ARCHITECTURE_NODES_LAB1 : ARCHITECTURE_NODES_LAB2;
  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];

  const activeSnippet =
    docLab === 'lab1'
      ? codeMode === 'vulnerable'
        ? VULNERABLE_CODE_LAB1
        : HARDENED_CODE_LAB1
      : codeMode === 'vulnerable'
        ? VULNERABLE_CODE_LAB2
        : HARDENED_CODE_LAB2;

  const handleSwitchDocLab = (next: LabId) => {
    setDocLab(next);
    setSelectedNodeId(next === 'lab1' ? 'api' : 'mailer');
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-slate-700">Technical Documentation</span>
              <span aria-hidden="true">·</span>
              <span>Muhammed Abdulazeez</span>
              <span aria-hidden="true">·</span>
              <span>2 Completed Labs</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-[1.15] [text-wrap:balance]">
              Architecture &amp; Threat Analysis for LLM-Connected APIs
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Explore the trust-boundary breakdowns behind both completed labs: over-privileged SQL tooling in Lab 01 (OWASP LLM06) and unsafe shell interpolation inside newsletter APIs in Lab 02 (CWE-78).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenLab(docLab)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap"
            >
              Launch {docLab === 'lab1' ? 'Lab 01' : 'Lab 02'} Sandbox
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <div
              role="group"
              aria-label="Choose documentation lab"
              className="inline-flex items-center p-1 bg-slate-200/80 rounded-lg"
            >
              <button
                type="button"
                onClick={() => handleSwitchDocLab('lab1')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  docLab === 'lab1'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Lab 01 · Excessive Agency
              </button>
              <button
                type="button"
                onClick={() => handleSwitchDocLab('lab2')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  docLab === 'lab2'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Lab 02 · API Command Injection
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
            {!heroImgError ? (
              <img
                src="/src/assets/images/lab_architecture_hero_1796068452004.jpg"
                alt="Isometric technical blueprint showing LLM tool router connecting to API gateway and backend services"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-300 space-y-2">
                <span className="font-mono text-xs text-orange-400">
                  Prompt → LLM Context → Tool Router → Backend Sink
                </span>
                <p className="text-sm text-slate-400">
                  Architecture Blueprint: LLM API Trust Boundaries
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Trust Boundary & Attack Flow Explorer */}
      <section id="trust-boundaries" className="space-y-6 pt-4 border-t border-slate-200">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            01. {docLab === 'lab1' ? 'Lab 01' : 'Lab 02'} Request Flow &amp; Trust Boundaries
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Select any stage in the pipeline to inspect the trust-boundary failure, defensive remediation, and test the stage payload inside the live sandbox.
          </p>
        </div>

        {/* Interactive Node Selector Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {nodes.map((node) => {
            const active = node.id === selectedNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between gap-2 ${
                  active
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      active ? 'text-orange-400' : 'text-slate-400'
                    }`}
                  >
                    {node.step}
                  </span>
                  <span
                    className={`text-xs truncate ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {node.trustZone}
                  </span>
                </div>
                <div className="font-display text-sm font-semibold leading-snug">
                  {node.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Node Detail Panel */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-orange-600">
                Stage {selectedNode.step}
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedNode.trustZone}</span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              {selectedNode.title}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {selectedNode.summary}
            </p>

            <div className="pt-2 space-y-2">
              <h4 className="text-xs font-semibold text-red-700 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                Vulnerability Mechanism
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedNode.vulnerabilityDetail}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Engineering Mitigation
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedNode.remediation}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <div className="text-xs text-slate-500">Stage Payload / Artifact</div>
              <div className="font-mono text-xs bg-white border border-slate-200 rounded px-3 py-2 text-slate-800 overflow-x-auto">
                {selectedNode.samplePayload}
              </div>
              {selectedNode.id !== 'db' && (
                <button
                  type="button"
                  onClick={() => onRunPayloadInLab(docLab, selectedNode.samplePayload)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Test Payload in Live Lab
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Vulnerable vs. Hardened Code Comparison */}
      <section className="space-y-5 pt-4 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
              02. Vulnerable vs. Hardened Implementation ({docLab === 'lab1' ? 'Lab 01' : 'Lab 02'})
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              {docLab === 'lab1'
                ? 'Compare exposing raw SQL tools against least-privilege read-only RPCs and explicit allowlists.'
                : 'Compare shell-interpolated mail delivery against strict RFC-5322 validation and parameterized SDK calls.'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center p-1 bg-slate-200/80 rounded-lg">
              <button
                type="button"
                onClick={() => setCodeMode('vulnerable')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  codeMode === 'vulnerable'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Vulnerable Code
              </button>
              <button
                type="button"
                onClick={() => setCodeMode('hardened')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  codeMode === 'hardened'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Hardened Fix
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              {copiedCode ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Snippet
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-300">
              {docLab === 'lab1'
                ? codeMode === 'vulnerable'
                  ? 'src/agent/tools.vulnerable.ts'
                  : 'src/agent/tools.hardened.ts'
                : codeMode === 'vulnerable'
                  ? 'src/api/newsletter.vulnerable.ts'
                  : 'src/api/newsletter.hardened.ts'}
            </span>
            <span
              className={
                codeMode === 'vulnerable' ? 'text-red-400' : 'text-emerald-400'
              }
            >
              {codeMode === 'vulnerable' ? 'Insecure · Vulnerable Sink' : 'Secure · Hardened'}
            </span>
          </div>
          <pre className="p-5 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto leading-relaxed">
            <code>{activeSnippet}</code>
          </pre>
        </div>
      </section>

      {/* Standards & Mitigation Matrix */}
      <section className="space-y-5 pt-4 border-t border-slate-200">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            03. Security Classification &amp; Controls (Labs 01 &amp; 02)
          </h2>
          <p className="text-sm text-slate-600">
            Standards mapping across both completed research labs and the defensive controls verified in Hardened Mode.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Lab</th>
                  <th className="py-3 px-4">Standard / ID</th>
                  <th className="py-3 px-4">Root Cause</th>
                  <th className="py-3 px-4">Required Mitigation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-orange-700 whitespace-nowrap">
                    Lab 01
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                    OWASP LLM06 · CWE-250
                  </td>
                  <td className="py-3.5 px-4 text-xs leading-relaxed">
                    Assistant holds unrestricted <code className="font-mono">debug_sql</code> capability in public storefront sessions.
                  </td>
                  <td className="py-3.5 px-4 text-xs leading-relaxed">
                    Remove administrative/debug tools from public agent registries; enforce explicit tool allowlists and read-only DB roles.
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-orange-700 whitespace-nowrap">
                    Lab 02
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                    OWASP LLM06 · CWE-78
                  </td>
                  <td className="py-3.5 px-4 text-xs leading-relaxed">
                    Newsletter API passes LLM-supplied <code className="font-mono">email</code> argument directly into an unquoted shell command.
                  </td>
                  <td className="py-3.5 px-4 text-xs leading-relaxed">
                    Validate <code className="font-mono">email</code> against strict RFC-5322 regexes and replace shell subprocesses with native mail SDK calls.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
