'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '@/data/profile';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return profile.commandPalette.filter((item) => {
      if (!needle) return true;
      return `${item.label} ${item.keywords}`.toLowerCase().includes(needle);
    });
  }, [query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = Boolean(target?.closest('input, textarea, [contenteditable="true"]'));
      if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setOpen(true);
        setQuery('');
        setCursor(0);
      }
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  function go(href: string) {
    setOpen(false);
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    window.location.href = href;
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-bg/70 p-4 backdrop-blur-sm" role="presentation" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="mx-auto mt-[12vh] w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          ref={input}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Jump to a section"
          aria-label="Search commands"
          className="w-full bg-transparent px-4 py-4 text-ink outline-none placeholder:text-muted"
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              setCursor((value) => Math.min(items.length - 1, value + 1));
            }
            if (event.key === 'ArrowUp') {
              event.preventDefault();
              setCursor((value) => Math.max(0, value - 1));
            }
            if (event.key === 'Enter' && items[cursor]) go(items[cursor].href);
          }}
        />
        <ul className="max-h-72 overflow-auto border-t border-line">
          {items.length === 0 ? (
            <li className="px-4 py-3 text-sm text-muted">No matches.</li>
          ) : (
            items.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`flex w-full px-4 py-3 text-left text-sm ${index === cursor ? 'bg-raised text-ink' : 'text-muted'}`}
                  onMouseEnter={() => setCursor(index)}
                  onClick={() => go(item.href)}
                >
                  {item.label}
                </button>
              </li>
            ))
          )}
        </ul>
        <p className="border-t border-line px-4 py-2 font-mono text-[11px] text-muted">esc to close · / to open</p>
      </div>
    </div>
  );
}
