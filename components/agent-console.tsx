'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

type Phase = 'message' | 'calling' | 'results' | 'guidance';

const PHASES: Phase[] = ['message', 'calling', 'results', 'guidance'];
const DWELL: Record<Phase, number> = {
  message: 1400,
  calling: 1700,
  results: 1900,
  guidance: 2600,
};

export function AgentConsole() {
  const reduced = usePrefersReducedMotion();
  const scenarios = profile.agentConsole.scenarios;
  const nodes = profile.agentConsole.nodes;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('guidance');
  const [paused, setPaused] = useState(false);
  const [shift, setShift] = useState({ x: 0, y: 0 });

  const scenario = scenarios[index];

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setTimeout(() => {
      const nextPhase = PHASES[(PHASES.indexOf(phase) + 1) % PHASES.length];
      if (phase === 'guidance') {
        setIndex((value) => (value + 1) % scenarios.length);
        setPhase('message');
        return;
      }
      setPhase(nextPhase);
    }, DWELL[phase]);
    return () => window.clearTimeout(timer);
  }, [phase, paused, reduced, scenarios.length]);

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setShift({ x, y });
  }

  const activeTools = new Set<string>(phase === 'message' ? [] : scenario.tools);
  const showResults = phase === 'results' || phase === 'guidance';
  const showGuidance = phase === 'guidance';

  return (
    <div
      className="agent-console rounded-[1.75rem] border border-line bg-surface/90 p-4 shadow-[0_20px_60px_rgb(0_0_0_/_0.18)] sm:p-5"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setShift({ x: 0, y: 0 })}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">agent.console</p>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:text-ink"
          aria-pressed={paused || reduced}
          onClick={() => setPaused((value) => !value)}
        >
          {reduced ? 'Manual' : paused ? 'Play' : 'Pause'}
        </button>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Agent connected to Salesforce, OMS, SAP, and Search AI">
          {nodes.map((node) => {
            const hot = activeTools.has(node.id);
            return (
              <g key={node.id}>
                <line
                  x1="50"
                  y1="50"
                  x2={node.x}
                  y2={node.y}
                  stroke={hot ? '#F2B544' : 'rgb(94 214 196 / 0.45)'}
                  strokeWidth={hot ? 0.7 : 0.35}
                />
                {hot && phase === 'calling' ? (
                  <circle r="1.3" fill="#F2B544">
                    <animateMotion
                      dur="1.1s"
                      repeatCount="indefinite"
                      path={`M50,50 L${node.x},${node.y}`}
                    />
                  </circle>
                ) : null}
              </g>
            );
          })}
          <g style={{ transform: `translate(${shift.x * -1.2}px, ${shift.y * -1.2}px)` }}>
            <circle cx="50" cy="50" r="8" fill="#0F1430" stroke="#F2B544" strokeWidth="0.8" />
            <text x="50" y="51.2" textAnchor="middle" fontSize="3.2" fill="#ECEEF8" fontFamily="ui-monospace, monospace">
              {profile.agentConsole.centerLabel}
            </text>
          </g>
          {nodes.map((node) => {
            const hot = activeTools.has(node.id);
            const labelY = node.y < 50 ? node.y - 8 : node.y + 11;
            return (
              <g
                key={`${node.id}-node`}
                style={{ transform: `translate(${shift.x * 4}px, ${shift.y * 4}px)` }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="4.6"
                  fill={hot ? '#F2B544' : '#161C3A'}
                  stroke={hot ? '#F2B544' : '#5ED6C4'}
                  strokeWidth="0.7"
                />
                <text
                  x={node.x}
                  y={labelY}
                  textAnchor="middle"
                  fontSize="3.6"
                  fill="#ECEEF8"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 min-h-[9.5rem] rounded-2xl bg-bg/70 p-4" aria-live="polite">
        <p className="font-mono text-[11px] text-teal">customer</p>
        <p className="mt-1 text-sm leading-relaxed">{scenario.customer}</p>
        {phase !== 'message' ? (
          <p className="mt-3 font-mono text-[11px] text-accent">
            calling {scenario.tools.map((tool) => tool.toUpperCase()).join(' + ')}
          </p>
        ) : null}
        {showResults
          ? scenario.toolResults.map((result) => (
              <p key={result.tool} className="mt-2 text-sm text-muted">
                <span className="text-teal">{result.tool}.</span> {result.text}
              </p>
            ))
          : null}
        {showGuidance ? <p className="mt-3 text-sm leading-relaxed text-ink">{scenario.guidance}</p> : null}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {scenarios.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            className={`rounded-full px-3 py-1 text-xs ${
              itemIndex === index ? 'bg-accent text-on-accent' : 'border border-line text-muted'
            }`}
            aria-pressed={itemIndex === index}
            onClick={() => {
              setPaused(true);
              setIndex(itemIndex);
              setPhase(reduced ? 'guidance' : 'message');
            }}
          >
            {item.id === 'accessory' ? 'Missing accessory' : item.id === 'warranty' ? 'Warranty' : 'Delayed order'}
          </button>
        ))}
      </div>
    </div>
  );
}
