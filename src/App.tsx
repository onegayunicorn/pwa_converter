/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Github, Zap, Code, LayoutGrid, Layers, Download, Bot } from 'lucide-react';

export default function App() {
  const [template, setTemplate] = useState('base');
  const [htmlContent, setHtmlContent] = useState('');

  return (
    <div className="min-h-screen bg-bg text-text font-sans flex flex-col">
      <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white font-bold">S</div>
          <h1 className="text-lg font-bold tracking-tighter">AI Studio</h1>
        </div>
        <div className="flex items-center gap-4 text-sm text-text-muted">
          <span>Connected: <strong>onegayunicorn</strong></span>
          <button className="px-4 py-2 bg-text text-white rounded-md font-semibold text-xs">Switch Repo</button>
        </div>
      </header>

      <main className="grid grid-cols-[260px_1fr_260px] gap-px bg-border flex-grow">
        <section className="bg-bg p-5 flex flex-col gap-4">
          <h2 className="text-xs uppercase tracking-wider text-text-muted mb-2">Template Library</h2>
          {['Base Neutral PWA', 'Quantum Agent', 'Static Portfolio'].map((t, i) => {
            const id = i === 0 ? 'base' : i === 1 ? 'quantum' : 'custom';
            return (
              <button
                key={t}
                onClick={() => setTemplate(id)}
                className={`text-left p-3 rounded-lg border bg-surface transition-all ${template === id ? 'border-primary shadow-[0_0_0_1px_var(--color-primary)]' : 'border-border'}`}
              >
                <h3 className="text-sm font-medium mb-1">{t}</h3>
                <p className="text-xs text-text-muted leading-relaxed">Description for {t}</p>
              </button>
            );
          })}
        </section>

        <section className="bg-surface p-5 flex flex-col gap-4">
          <h2 className="text-xs uppercase tracking-wider text-text-muted mb-2">Content Editor</h2>
          <div className="flex-grow border border-border rounded-lg flex flex-col overflow-hidden">
            <div className="px-3 py-2 bg-gray-100 border-b border-border font-mono text-xs text-text-muted">index.html</div>
            <textarea
              className="flex-grow p-3 font-mono text-xs leading-6 text-secondary"
              value={htmlContent}
              onChange={(e) => setHtmlContent(e.target.value)}
              placeholder="Paste your HTML content here..."
            />
          </div>
        </section>

        <section className="bg-bg p-5 flex flex-col gap-4">
          <h2 className="text-xs uppercase tracking-wider text-text-muted mb-2">Deployment</h2>
          <div className="flex flex-col gap-3">
            <button className="w-full py-3 bg-primary text-white rounded-md font-semibold text-sm">Preview PWA</button>
            <button className="w-full py-3 bg-white border border-border rounded-md font-semibold text-sm">Validate Manifest</button>
          </div>
          
          <h2 className="text-xs uppercase tracking-wider text-text-muted mt-4 mb-2">GitHub Settings</h2>
          <input type="text" className="w-full p-2 border border-border rounded-md text-xs" placeholder="Repository Name" />
          <select className="w-full p-2 border border-border rounded-md text-xs">
            <option>Public Repository</option>
            <option>Private Repository</option>
          </select>
          <button className="w-full py-3 mt-3 bg-success text-white rounded-md font-semibold text-sm">Deploy to GitHub</button>
        </section>
      </main>

      <footer className="h-8 bg-surface border-t border-border flex items-center justify-between px-6 text-xs text-text-muted">
        <div>onegayunicorn/ai-studio-pwa-converter</div>
        <div>&copy; 2024 PWA Workbench</div>
      </footer>
    </div>
  );
}
