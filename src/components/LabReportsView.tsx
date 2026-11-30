import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPLETED_LABS, LAB2_EVIDENCE_SCREENSHOTS } from '../data/curriculum';
import { LabId } from '../engine/labSimulator';

interface LabReportsViewProps {
  onOpenLab: (lab: LabId) => void;
}

export const LabReportsView: React.FC<LabReportsViewProps> = ({ onOpenLab }) => {
  const [selectedLabId, setSelectedLabId] = useState<LabId>('lab2');
  const selectedLab =
    COMPLETED_LABS.find((l) => l.id === selectedLabId) ?? COMPLETED_LABS[0];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <section className="space-y-2 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-700">Completed Engagement Reports</span>
          <span aria-hidden="true">·</span>
          <span>Muhammed Abdulazeez</span>
          <span aria-hidden="true">·</span>
          <span>2 / 2 Labs Completed</span>
        </div>
        <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
          Completed Lab Reports &amp; Verification Evidence
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Reproducible assessment notes, methodology chains, and captured execution screenshots across both completed PortSwigger Web Security Academy LLM labs.
        </p>
      </section>

      {/* Two-Lab Summary Cards + Report Spec */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-3">
          {COMPLETED_LABS.map((lab) => {
            const isSelected = lab.id === selectedLab.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setSelectedLabId(lab.id)}
                className={`w-full text-left p-5 rounded-xl border transition-colors space-y-2 ${
                  isSelected
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      isSelected ? 'text-orange-400' : 'text-orange-600'
                    }`}
                  >
                    Lab {lab.number}
                  </span>
                  <span className={isSelected ? 'text-emerald-400' : 'text-emerald-700'}>
                    Completed · Live
                  </span>
                </div>
                <div className="font-display text-base font-bold leading-snug">
                  {lab.title}
                </div>
                <div
                  className={`text-xs ${
                    isSelected ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {lab.difficulty} · {lab.cwe}
                </div>
              </button>
            );
          })}
        </div>

        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-orange-600">
                  Lab {selectedLab.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedLab.owaspTag}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLab.cwe}</span>
                <span aria-hidden="true">·</span>
                <span>Target: {selectedLab.targetPersona}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                {selectedLab.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenLab(selectedLab.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Open Live Sandbox
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">
                Finding Summary
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedLab.summary}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">
                Assessment Objective
              </h3>
              <p className="text-sm font-medium text-slate-900 leading-relaxed">
                {selectedLab.objective}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-2">
                Reproduced Methodology
              </h3>
              <ol className="space-y-2">
                {selectedLab.attackChain.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5"
                  >
                    <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums pt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <h3 className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5 mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                Defensive Remediation Verified
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedLab.defenseSummary}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Captured Hands-On Evidence Gallery for Lab 02 */}
      <section className="space-y-5 pt-4 border-t border-slate-200">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            Lab 02 Walkthrough Evidence (Arti Ficial &amp; Email Client)
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl">
            Step-by-step screenshots captured during live testing of API discovery, parameter inspection, Email Client verification, and execution context confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LAB2_EVIDENCE_SCREENSHOTS.map((shot) => (
            <figure
              key={shot.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden">
                <img
                  src={shot.image}
                  alt={shot.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="p-4 space-y-1.5">
                <div className="font-mono text-xs font-semibold text-orange-600">
                  {shot.step}
                </div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {shot.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {shot.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};
