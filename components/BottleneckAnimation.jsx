'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const queuedItems = [
  { id: 1, label: 'Call',   x: '25%', y: '50%', d: '0s'   },
  { id: 2, label: 'Lead',   x: '31%', y: '42%', d: '.3s'  },
  { id: 3, label: 'Quote',  x: '32%', y: '58%', d: '.6s'  },
  { id: 4, label: 'Email',  x: '37%', y: '35%', d: '.9s'  },
  { id: 5, label: 'Review', x: '38%', y: '65%', d: '1.2s' },
  { id: 6, label: 'Task',   x: '41%', y: '48%', d: '1.5s' },
  { id: 7, label: 'Call',   x: '35%', y: '50%', d: '1.8s' },
  { id: 8, label: 'Lead',   x: '29%', y: '67%', d: '2.1s' },
];

const routedItems = [
  { id: 1,  label: 'Call',    lane: 'main',   d: '0s'    },
  { id: 2,  label: 'Lead',    lane: 'top',    d: '.25s'  },
  { id: 3,  label: 'Quote',   lane: 'bottom', d: '.5s'   },
  { id: 4,  label: 'Chat',    lane: 'main',   d: '.75s'  },
  { id: 5,  label: 'Email',   lane: 'top',    d: '1s'    },
  { id: 6,  label: 'Task',    lane: 'bottom', d: '1.25s' },
  { id: 7,  label: 'Review',  lane: 'main',   d: '1.5s'  },
  { id: 8,  label: 'Booking', lane: 'top',    d: '1.75s' },
  { id: 9,  label: 'Call',    lane: 'bottom', d: '2s'    },
  { id: 10, label: 'Lead',    lane: 'main',   d: '2.25s' },
  { id: 11, label: 'Quote',   lane: 'top',    d: '2.5s'  },
  { id: 12, label: 'Task',    lane: 'bottom', d: '2.75s' },
];

const systemCards = [
  ['01', 'Lead Capture',   'Every inquiry enters the system'],
  ['02', 'Auto Follow-Up', 'SMS + email keep work moving'],
  ['03', 'Smart Routing',  'The right next step happens automatically'],
  ['04', 'Reporting',      'You see what is stuck and what is flowing'],
];

function WorkItem({ label, className = '', style = {} }) {
  return (
    <div
      className={`work-item ${className}`}
      style={{
        position: 'absolute',
        zIndex: 20,
        display: 'flex',
        height: '40px',
        minWidth: '64px',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,.15)',
        background: '#0a0a0a',
        padding: '0 12px',
        fontSize: '11px',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '.06em',
        color: '#fff',
        boxShadow: '0 4px 16px rgba(0,0,0,.4)',
        ...style,
      }}
    >
      {label}
    </div>
  );
}

function RoutedWorkItem({ item, isActive }) {
  const laneClass =
    item.lane === 'top'
      ? 'animate-route-top'
      : item.lane === 'bottom'
      ? 'animate-route-bottom'
      : 'animate-route-main';

  return (
    <WorkItem
      label={item.label}
      className={isActive ? laneClass : ''}
      style={{
        opacity: isActive ? undefined : 0,
        border: '1px solid rgba(232,101,31,.4)',
        background: '#150c08',
        color: '#e8651f',
        animationDelay: item.d,
      }}
    />
  );
}

export default function BottleneckAnimation() {
  const [isBroken, setIsBroken] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (isBroken) return;
    const timer = setTimeout(() => setShowButton(true), 3000);
    return () => clearTimeout(timer);
  }, [isBroken]);

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#070707',
        padding: '80px 16px',
        color: '#fff',
      }}
    >
      <style>{`
        @keyframes pileIn {
          0%   { left: -10%; top: 50%; opacity: 0; transform: scale(.8); }
          30%  { opacity: 1; }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes shakeJam {
          0%,100% { transform: translateX(0); }
          25%     { transform: translateX(-3px); }
          50%     { transform: translateX(3px); }
          75%     { transform: translateX(-2px); }
        }
        @keyframes warningPulse {
          0%,100% { opacity: .35; box-shadow: 0 0 0 rgba(239,68,68,0); }
          50%     { opacity: 1;   box-shadow: 0 0 48px rgba(239,68,68,.45); }
        }
        @keyframes gateOpen {
          0%   { width: 18px;  background: #ef4444; opacity: 1; }
          100% { width: 120px; background: #e8651f; opacity: 1; }
        }
        @keyframes routeMain {
          0%   { left: 0%;  top: 48%; opacity: 0; transform: scale(.75); }
          8%   { opacity: 1; }
          100% { left: 92%; top: 48%; opacity: 0; transform: scale(1); }
        }
        @keyframes routeTop {
          0%   { left: 0%;  top: 48%; opacity: 0; transform: scale(.75); }
          8%   { opacity: 1; }
          48%  { left: 47%; top: 48%; }
          100% { left: 92%; top: 24%; opacity: 0; transform: scale(1); }
        }
        @keyframes routeBottom {
          0%   { left: 0%;  top: 48%; opacity: 0; transform: scale(.75); }
          8%   { opacity: 1; }
          48%  { left: 47%; top: 48%; }
          100% { left: 92%; top: 72%; opacity: 0; transform: scale(1); }
        }
        @keyframes lineGlow {
          0%,100% { opacity: .55; }
          50%     { opacity: 1; }
        }
        @keyframes successPop {
          0%   { opacity: 0; transform: translateY(12px) scale(.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-pile-in    { animation: pileIn 2.8s ease-out forwards; }
        .animate-shake-jam  { animation: shakeJam .42s ease-in-out infinite; }
        .animate-warning-pulse { animation: warningPulse 1.6s ease-in-out infinite; }
        .animate-gate-open  { animation: gateOpen .9s ease-out forwards; }
        .animate-route-main { animation: routeMain 3s linear infinite; }
        .animate-route-top  { animation: routeTop  3s linear infinite; }
        .animate-route-bottom { animation: routeBottom 3s linear infinite; }
        .animate-line-glow  { animation: lineGlow 1.8s ease-in-out infinite; }
        .animate-success-pop { animation: successPop .5s ease-out forwards; }
        .il-btn-orange {
          display: inline-flex; align-items: center; justify-content: center;
          border-radius: 12px; padding: 12px 24px;
          background: #e8651f; color: #fff;
          font-size: 13px; font-weight: 900; text-transform: uppercase; letter-spacing: .06em;
          border: none; cursor: pointer; transition: background .2s, transform .2s;
          text-decoration: none;
        }
        .il-btn-orange:hover { background: #1b5e6b; transform: translateY(-2px); }
        .il-btn-ghost {
          display: inline-flex; align-items: center; justify-content: center;
          border-radius: 12px; padding: 12px 24px;
          background: transparent; color: #fff;
          font-size: 13px; font-weight: 700;
          border: 1px solid rgba(255,255,255,.15); cursor: pointer; transition: border-color .2s, color .2s;
        }
        .il-btn-ghost:hover { border-color: rgba(232,101,31,.7); color: #e8651f; }
      `}</style>

      {/* Radial bg accents */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(circle at 20% 20%,rgba(232,101,31,0.16),transparent 28%),radial-gradient(circle at 80% 55%,rgba(27,94,107,0.12),transparent 28%)',
      }} />
      {/* Grid dots */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: .08,
        backgroundImage: 'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',
        backgroundSize: '44px 44px',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1220px', margin: '0 auto', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '48px', alignItems: 'center' }}>

        {/* ── Left copy ── */}
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            borderRadius: '999px', border: '1px solid rgba(232,101,31,.30)',
            background: 'rgba(232,101,31,.10)', padding: '8px 16px',
            fontSize: '11px', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '.24em', color: '#e8651f', marginBottom: '20px',
          }}>
            Interactive Bottleneck Demo
          </div>
          <h2 style={{ fontFamily: '"DM Serif Display",serif', fontSize: 'clamp(2.4rem,5vw,4rem)', lineHeight: '.97', letterSpacing: '-.04em', marginBottom: '20px' }}>
            Watch work pile up. Then break the bottleneck.
          </h2>
          <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#d1d5db', maxWidth: '480px', marginBottom: '32px' }}>
            IronLine shows where your operation is getting stuck, then builds automated systems that keep calls, leads, tasks, and follow-ups moving — even when volume increases.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '32px' }}>
            {[['Before','Manual pileups'],['Action','Break the choke point'],['After','Higher volume handled']].map(([num, label]) => (
              <div key={num} style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,.10)', background: 'rgba(255,255,255,.04)', padding: '16px' }}>
                <div style={{ fontSize: '13px', fontWeight: 900, color: '#e8651f' }}>{num}</div>
                <div style={{ marginTop: '4px', fontSize: '13px', fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="il-btn-orange">Get a Free Bottleneck Review</Link>
            <button
              type="button"
              className="il-btn-ghost"
              onClick={() => {
                setIsBroken(false);
                setShowButton(false);
                setTimeout(() => setShowButton(true), 3000);
              }}
            >
              Replay Demo
            </button>
          </div>
        </div>

        {/* ── Right: animation panel ── */}
        <div style={{ borderRadius: '32px', border: '1px solid rgba(255,255,255,.10)', background: 'rgba(17,17,17,.80)', padding: '24px', boxShadow: '0 32px 80px rgba(0,0,0,.5)' }}>

          {/* Panel header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', borderBottom: '1px solid rgba(255,255,255,.10)', paddingBottom: '16px', marginBottom: '20px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.28em', color: '#6b7280' }}>IronLine Operating Flow</div>
              <div style={{ marginTop: '4px', fontSize: '1.1rem', fontWeight: 900 }}>
                {isBroken ? 'Automation Handling Increased Volume' : 'Manual Bottleneck Building Pressure'}
              </div>
            </div>
            <div style={{
              borderRadius: '999px', border: isBroken ? '1px solid rgba(52,211,153,.30)' : '1px solid rgba(239,68,68,.30)',
              background: isBroken ? 'rgba(52,211,153,.10)' : 'rgba(239,68,68,.10)',
              color: isBroken ? '#6ee7b7' : '#fca5a5',
              padding: '4px 12px', fontSize: '11px', fontWeight: 900, whiteSpace: 'nowrap',
            }}>
              {isBroken ? 'FLOWING' : 'JAMMED'}
            </div>
          </div>

          {/* Canvas */}
          <div style={{ position: 'relative', minHeight: '560px', overflow: 'hidden', borderRadius: '24px', border: '1px solid rgba(255,255,255,.10)', background: '#090909', padding: '20px' }}>
            {/* Track tube */}
            <div style={{ position: 'absolute', left: '20px', right: '20px', top: '50%', height: '64px', transform: 'translateY(-50%)', borderRadius: '999px', border: '1px solid rgba(255,255,255,.10)', background: 'rgba(39,39,39,.90)' }} />
            {/* Red pressure fill */}
            <div style={{ position: 'absolute', left: '32px', top: '50%', height: '12px', width: '35%', transform: 'translateY(-50%)', borderRadius: '999px', background: 'rgba(239,68,68,.25)' }} />

            {/* Gate / valve */}
            <div
              className={isBroken ? 'animate-gate-open' : 'animate-warning-pulse'}
              style={{
                position: 'absolute', left: '45%', top: '50%', zIndex: 10,
                height: '112px', transform: 'translateY(-50%)', borderRadius: '999px',
                ...(isBroken ? {} : { width: '20px', background: '#ef4444' }),
              }}
            />

            {/* Flow lines (after broken) */}
            {isBroken && (
              <>
                <div className="animate-line-glow" style={{ position: 'absolute', left: '48%', top: '27%', height: '8px', width: '42%', transform: 'rotate(-11deg)', borderRadius: '999px', background: '#e8651f' }} />
                <div className="animate-line-glow" style={{ position: 'absolute', left: '48%', top: '72%', height: '8px', width: '42%', transform: 'rotate(11deg)', borderRadius: '999px', background: '#e8651f' }} />
                <div className="animate-line-glow" style={{ position: 'absolute', left: '49%', top: '50%', height: '12px', width: '40%', transform: 'translateY(-50%)', borderRadius: '999px', background: 'rgba(232,101,31,.80)' }} />
              </>
            )}

            {/* Queued (jammed) items */}
            {!isBroken && queuedItems.map((item) => (
              <WorkItem
                key={item.id}
                label={item.label}
                className="animate-pile-in animate-shake-jam"
                style={{
                  left: item.x, top: item.y,
                  animationDelay: item.d,
                  border: '1px solid rgba(239,68,68,.25)',
                  background: '#160b0b', color: '#fecaca',
                }}
              />
            ))}

            {/* Routed (flowing) items */}
            {isBroken && routedItems.map((item) => (
              <RoutedWorkItem key={item.id} item={item} isActive={isBroken} />
            ))}

            {/* Before card */}
            <div style={{ position: 'absolute', left: '24px', top: '24px', width: '192px', borderRadius: '16px', border: '1px solid rgba(239,68,68,.20)', background: 'rgba(239,68,68,.10)', padding: '16px' }}>
              <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.20em', color: '#fca5a5' }}>Before</div>
              <div style={{ marginTop: '8px', fontSize: '1.1rem', fontWeight: 900 }}>Work piles up</div>
              <p style={{ marginTop: '8px', fontSize: '12px', lineHeight: 1.55, color: '#d1d5db' }}>One manual choke point slows down calls, leads, follow-ups, and task handoffs.</p>
            </div>

            {/* Bottleneck label */}
            <div style={{ position: 'absolute', left: '45%', top: '36%', zIndex: 30, transform: 'translateX(-50%)', borderRadius: '16px', border: '1px solid rgba(239,68,68,.30)', background: '#130909', padding: '12px 16px', textAlign: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.4)' }}>
              <div style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.20em', color: '#fca5a5' }}>Bottleneck</div>
              <div style={{ fontSize: '13px', fontWeight: 700 }}>Manual follow-up</div>
            </div>

            {/* Break button */}
            {!isBroken && showButton && (
              <button
                type="button"
                onClick={() => setIsBroken(true)}
                style={{
                  position: 'absolute', left: '50%', top: '73%', zIndex: 40, transform: 'translateX(-50%)',
                  borderRadius: '16px', background: '#e8651f', padding: '16px 28px',
                  fontSize: '13px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.06em',
                  color: '#fff', border: 'none', cursor: 'pointer',
                  boxShadow: '0 0 40px rgba(232,101,31,.45)',
                  transition: 'transform .2s, background .2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#1b5e6b'; e.currentTarget.style.transform = 'translateX(-50%) translateY(-4px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#e8651f'; e.currentTarget.style.transform = 'translateX(-50%)'; }}
              >
                Break the Bottleneck
              </button>
            )}

            {/* Queue pressure */}
            {!isBroken && (
              <div style={{ position: 'absolute', bottom: '24px', left: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,.10)', background: 'rgba(255,255,255,.04)', padding: '16px' }}>
                <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.20em', color: '#6b7280' }}>Queue Pressure</div>
                <div style={{ marginTop: '8px', display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fca5a5' }}>Rising</span>
                </div>
              </div>
            )}

            {/* Post-break cards */}
            {isBroken && (
              <>
                <div className="animate-success-pop" style={{ position: 'absolute', left: '24px', bottom: '24px', borderRadius: '16px', border: '1px solid rgba(52,211,153,.20)', background: 'rgba(52,211,153,.10)', padding: '16px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.20em', color: '#6ee7b7' }}>New Volume</div>
                  <div style={{ marginTop: '8px', display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                    <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff' }}>3x</span>
                    <span style={{ paddingBottom: '4px', fontSize: '12px', color: '#d1d5db' }}>handled</span>
                  </div>
                </div>
                <div className="animate-success-pop" style={{ position: 'absolute', right: '24px', top: '24px', display: 'grid', width: '240px', gap: '12px' }}>
                  {systemCards.slice(0, 2).map(([num, title, sub]) => (
                    <div key={title} style={{ borderRadius: '16px', border: '1px solid rgba(232,101,31,.25)', background: 'rgba(232,101,31,.10)', padding: '12px', backdropFilter: 'blur(4px)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#e8651f', display: 'grid', placeItems: 'center', fontSize: '11px', fontWeight: 900, color: '#fff', flexShrink: 0 }}>{num}</div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 900 }}>{title}</div>
                          <div style={{ fontSize: '11px', color: '#d1d5db' }}>{sub}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="animate-success-pop" style={{ position: 'absolute', right: '24px', bottom: '24px', display: 'grid', width: '240px', gap: '12px' }}>
                  {systemCards.slice(2).map(([num, title, sub]) => (
                    <div key={title} style={{ borderRadius: '16px', border: '1px solid rgba(232,101,31,.25)', background: 'rgba(232,101,31,.10)', padding: '12px', backdropFilter: 'blur(4px)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#e8651f', display: 'grid', placeItems: 'center', fontSize: '11px', fontWeight: 900, color: '#fff', flexShrink: 0 }}>{num}</div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 900 }}>{title}</div>
                          <div style={{ fontSize: '11px', color: '#d1d5db' }}>{sub}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="animate-success-pop" style={{ position: 'absolute', left: '50%', top: '24px', transform: 'translateX(-50%)', borderRadius: '16px', border: '1px solid rgba(232,101,31,.30)', background: 'rgba(0,0,0,.70)', padding: '12px 20px', textAlign: 'center', backdropFilter: 'blur(4px)', whiteSpace: 'nowrap' }}>
                  <div style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.24em', color: '#e8651f' }}>IronLine System Layer</div>
                  <div style={{ marginTop: '4px', fontSize: '13px', fontWeight: 700 }}>Automation opens the flow</div>
                </div>
              </>
            )}
          </div>

          {/* Bottom status bar */}
          <div style={{ marginTop: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,.10)', background: 'rgba(255,255,255,.04)', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.28em', color: isBroken ? '#6ee7b7' : '#e8651f' }}>
                  {isBroken ? 'Bottleneck Broken' : showButton ? 'Action Required' : 'Pressure Building'}
                </div>
                <h3 style={{ fontFamily: '"DM Serif Display",serif', marginTop: '8px', fontSize: '1.1rem', fontWeight: 900, lineHeight: 1.3 }}>
                  {isBroken
                    ? 'The system now handles more incoming work without creating a new pileup.'
                    : showButton
                    ? 'The operation needs a system, not another reminder to follow up.'
                    : 'Incoming work is stacking up because every path depends on manual follow-up.'}
                </h3>
                <p style={{ marginTop: '8px', fontSize: '.88rem', lineHeight: 1.6, color: '#9ca8b8' }}>
                  {isBroken
                    ? 'More leads can enter the business because automation captures, routes, follows up, and reports before the work gets stuck.'
                    : 'This is what happens when calls, forms, messages, and tasks all wait on one overloaded process.'}
                </p>
              </div>
              <div style={{
                flexShrink: 0, width: '64px', height: '64px',
                borderRadius: '16px',
                border: isBroken ? '1px solid rgba(52,211,153,.20)' : '1px solid rgba(232,101,31,.20)',
                background: isBroken ? 'rgba(52,211,153,.10)' : 'rgba(232,101,31,.10)',
                color: isBroken ? '#6ee7b7' : '#e8651f',
                display: 'grid', placeItems: 'center',
                fontSize: '1.6rem', fontWeight: 900,
              }}>
                {isBroken ? '✓' : '!'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
