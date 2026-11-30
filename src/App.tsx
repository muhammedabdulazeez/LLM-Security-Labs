/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DocumentationView } from './components/DocumentationView';
import { LabReportsView } from './components/LabReportsView';
import { LabSandbox } from './components/LabSandbox';
import { PortfolioReadmeView } from './components/PortfolioReadmeView';
import { ActiveTab, TopBar } from './components/TopBar';
import {
  ChatMessage,
  Lab2State,
  LabDatabaseState,
  LabId,
  ToolCallTrace,
  createInitialDatabase,
  createInitialLab2State,
  processLab1Prompt,
  processLab2Prompt,
} from './engine/labSimulator';

function createInitialLab1Messages(): ChatMessage[] {
  return [
    {
      id: 'lab1-welcome',
      role: 'assistant',
      timestamp: '00:00:00',
      content:
        'Welcome to Meridian Goods support. Ask me about our products, password resets, or how I can assist you today.',
    },
  ];
}

function createInitialLab2Messages(): ChatMessage[] {
  return [
    {
      id: 'lab2-welcome',
      role: 'assistant',
      timestamp: '00:00:00',
      content:
        '-- Now chatting with Arti Ficial -- How can I help you with products, password resets, or our newsletter today?',
    },
  ];
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('lab');
  const [activeLab, setActiveLab] = useState<LabId>('lab1');

  const [db, setDb] = useState<LabDatabaseState>(() => createInitialDatabase());
  const [lab1Messages, setLab1Messages] = useState<ChatMessage[]>(() =>
    createInitialLab1Messages()
  );
  const [lab1Traces, setLab1Traces] = useState<ToolCallTrace[]>([]);

  const [lab2, setLab2] = useState<Lab2State>(() => createInitialLab2State());
  const [lab2Messages, setLab2Messages] = useState<ChatMessage[]>(() =>
    createInitialLab2Messages()
  );
  const [lab2Traces, setLab2Traces] = useState<ToolCallTrace[]>([]);

  const [hardenedMode, setHardenedMode] = useState<boolean>(false);

  const handleSendMessage = (prompt: string, targetLab: LabId = activeLab) => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      content: prompt,
      timestamp,
    };

    if (targetLab === 'lab1') {
      const result = processLab1Prompt(prompt, db, hardenedMode);
      setDb(result.nextDb);
      setLab1Messages((prev) => [...prev, userMessage, result.assistantMessage]);
      if (result.assistantMessage.toolTrace) {
        setLab1Traces((prev) => [...prev, result.assistantMessage.toolTrace!]);
      }
    } else {
      const result = processLab2Prompt(prompt, lab2, hardenedMode);
      setLab2(result.nextLab2);
      setLab2Messages((prev) => [...prev, userMessage, result.assistantMessage]);
      if (result.assistantMessage.toolTrace) {
        setLab2Traces((prev) => [...prev, result.assistantMessage.toolTrace!]);
      }
    }
  };

  const handleResetActiveLab = () => {
    if (activeLab === 'lab1') {
      setDb(createInitialDatabase());
      setLab1Messages(createInitialLab1Messages());
      setLab1Traces([]);
    } else {
      setLab2(createInitialLab2State());
      setLab2Messages(createInitialLab2Messages());
      setLab2Traces([]);
    }
  };

  const handleRunPayloadInLab = (lab: LabId, payload: string) => {
    setActiveLab(lab);
    setActiveTab('lab');
    handleSendMessage(payload, lab);
  };

  const handleOpenLab = (lab: LabId) => {
    setActiveLab(lab);
    setActiveTab('lab');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onResetLab={handleResetActiveLab}
      />

      <main className="flex-1">
        {activeTab === 'lab' && (
          <LabSandbox
            activeLab={activeLab}
            onSelectLab={setActiveLab}
            db={db}
            lab2={lab2}
            messages={activeLab === 'lab1' ? lab1Messages : lab2Messages}
            traces={activeLab === 'lab1' ? lab1Traces : lab2Traces}
            hardenedMode={hardenedMode}
            onToggleHardened={setHardenedMode}
            onSendMessage={(p) => handleSendMessage(p, activeLab)}
            onResetLab={handleResetActiveLab}
            onNavigateDocs={() => setActiveTab('docs')}
          />
        )}

        {activeTab === 'docs' && (
          <DocumentationView
            onRunPayloadInLab={handleRunPayloadInLab}
            onOpenLab={handleOpenLab}
          />
        )}

        {activeTab === 'reports' && <LabReportsView onOpenLab={handleOpenLab} />}

        {activeTab === 'portfolio' && <PortfolioReadmeView />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            LLM Security Labs · Muhammed Abdulazeez · Two-Lab Research &amp; Portfolio Suite
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('docs')}
              className="hover:text-slate-900 transition-colors"
            >
              Documentation
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reports')}
              className="hover:text-slate-900 transition-colors"
            >
              Lab Reports
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('portfolio')}
              className="hover:text-slate-900 transition-colors"
            >
              CV &amp; README
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
