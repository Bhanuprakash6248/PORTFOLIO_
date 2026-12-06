'use client';

import { FormEvent, useId, useState } from 'react';
import { answerQuestion } from '@/lib/answer';

type Turn = { role: 'user' | 'agent'; text: string };

const starters = ['Who are you?', 'Harman / JBL', 'Epson', 'Contact'];

export function AgentChat() {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([
    { role: 'agent', text: 'Ask about the work, StarAgent, or how to reach Bhanu.' },
  ]);

  async function ask(message: string) {
    const trimmed = message.trim();
    if (!trimmed || pending) return;
    setTurns((current) => [...current, { role: 'user', text: trimmed }]);
    setDraft('');
    setPending(true);
    let answer = answerQuestion(trimmed);
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      if (response.ok) {
        const data = (await response.json()) as { answer?: string };
        if (data.answer) answer = data.answer;
      }
    } catch {
      answer = answerQuestion(trimmed);
    }
    setTurns((current) => [...current, { role: 'agent', text: answer }]);
    setPending(false);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void ask(draft);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open ? (
        <section
          role="dialog"
          aria-labelledby={titleId}
          className="flex h-[28rem] w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 id={titleId} className="font-display text-lg">
              Talk to my agent
            </h2>
            <button type="button" className="text-sm text-muted" onClick={() => setOpen(false)}>
              Close
            </button>
          </header>
          <div className="flex-1 space-y-3 overflow-auto px-4 py-3" aria-live="polite">
            {turns.map((turn, index) => (
              <p
                key={`${turn.role}-${index}`}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  turn.role === 'agent' ? 'bg-bg text-ink' : 'ml-auto bg-accent text-on-accent'
                }`}
              >
                {turn.text}
              </p>
            ))}
            {pending ? <p className="text-xs text-muted">Looking that up…</p> : null}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {starters.map((starter) => (
              <button
                key={starter}
                type="button"
                className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted"
                onClick={() => void ask(starter)}
              >
                {starter}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2 border-t border-line p-3">
            <label className="sr-only" htmlFor="agent-question">
              Question
            </label>
            <input
              id="agent-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="min-w-0 flex-1 rounded-full border border-line bg-bg px-3 py-2 text-sm outline-none"
              placeholder="Ask a question"
            />
            <button type="submit" className="rounded-full bg-accent px-3 py-2 text-sm text-on-accent">
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        className="rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-on-accent shadow-lg"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        Talk to my agent
      </button>
    </div>
  );
}
