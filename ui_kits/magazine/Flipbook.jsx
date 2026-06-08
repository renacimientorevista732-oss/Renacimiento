// Renacimiento UI kit — Flipbook viewer (page-turn, spread, zoom, fullscreen, keyboard)
// Recreation for the design system: pages are styled magazine spreads, not a real PDF.

function FlipPage({ page, side }) {
  // page: { img, kicker, title, body, num, cover }
  const isCover = page.cover;
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: isCover ? 'var(--indigo-700)' : 'var(--paper-0)',
      boxShadow: side === 'left' ? 'inset -14px 0 24px -16px rgba(0,0,0,0.28)' : 'inset 14px 0 24px -16px rgba(0,0,0,0.28)',
    }}>
      {page.img && (
        <img src={page.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: isCover ? '100%' : '52%', objectFit: 'cover' }} />
      )}
      {isCover ? (
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(33,33,78,0.1), rgba(33,33,78,0.85))', padding: '32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: 'var(--paper-1)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.01em' }}>RENACIMIENTO</div>
          <div>
            <div style={{ fontFamily: 'var(--font-title)', fontSize: 12, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--yellow-400)', marginBottom: 8 }}>Edición 04 · Junio 2026</div>
            <div style={{ fontFamily: 'var(--font-title)', fontSize: 30, lineHeight: 1.05 }}>La fuerza de lo colectivo</div>
          </div>
        </div>
      ) : (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: '52%', padding: '22px 26px', display: 'flex', flexDirection: 'column' }}>
          {page.kicker && <div style={{ fontFamily: 'var(--font-title)', fontSize: 10, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)', fontWeight: 700, marginBottom: 6 }}>{page.kicker}</div>}
          {page.title && <div style={{ fontFamily: 'var(--font-title)', fontSize: 20, lineHeight: 1.08, color: 'var(--ink-900)', marginBottom: 8 }}>{page.title}</div>}
          {page.body && <div style={{ fontFamily: 'var(--font-body)', fontSize: 9.5, lineHeight: 1.55, color: 'var(--ink-700)', columnCount: 2, columnGap: 16, flex: 1, overflow: 'hidden' }}>{page.body}</div>}
        </div>
      )}
      {page.num && <div style={{ position: 'absolute', bottom: 8, [side === 'left' ? 'left' : 'right']: 16, fontFamily: 'var(--font-body)', fontSize: 9, color: isCover ? 'rgba(255,255,255,0.6)' : 'var(--ink-400)' }}>{page.num}</div>}
    </div>
  );
}

function Flipbook({ pages }) {
  const [spread, setSpread] = React.useState(0); // spread 0 = pages[0..1]
  const [turn, setTurn] = React.useState(null);   // {dir, progress}
  const [zoom, setZoom] = React.useState(1);
  const [fs, setFs] = React.useState(false);
  const total = pages.length;
  const maxSpread = Math.ceil(total / 2) - 1;
  const busy = React.useRef(false);

  const go = (dir) => {
    if (busy.current) return;
    const next = spread + dir;
    if (next < 0 || next > maxSpread) return;
    busy.current = true;
    setTurn({ dir });
    setTimeout(() => { setSpread(next); setTurn(null); busy.current = false; }, 680);
  };

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(2, z + 0.25));
      if (e.key === '-') setZoom((z) => Math.max(1, z - 0.25));
      if (e.key === 'Escape') setFs(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const L = pages[spread * 2];
  const R = pages[spread * 2 + 1];
  // turning leaf content
  let frontPage, backPage;
  if (turn) {
    if (turn.dir === 1) { frontPage = R; backPage = pages[(spread + 1) * 2]; }
    else { frontPage = L; backPage = pages[(spread - 1) * 2 + 1]; }
  }

  const PW = 320, PH = 420; // page size

  const Ctrl = ({ onClick, children, label, disabled }) => (
    <button onClick={onClick} disabled={disabled} aria-label={label} title={label} style={{
      width: 40, height: 40, borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-border-strong)',
      background: 'var(--paper-0)', color: 'var(--ink-700)', cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'background var(--dur-fast)',
    }} onMouseEnter={(e)=>{if(!disabled)e.currentTarget.style.background='var(--paper-2)';}} onMouseLeave={(e)=>e.currentTarget.style.background='var(--paper-0)'}>{children}</button>
  );

  const stage = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-5)' }}>
      {/* book */}
      <div style={{ perspective: 2200, transform: `scale(${zoom})`, transition: 'transform var(--dur-base) var(--ease-out)' }}>
        <div style={{ position: 'relative', display: 'flex', width: PW * 2, height: PH, boxShadow: 'var(--shadow-lg)', background: 'var(--paper-0)' }}>
          {/* left page */}
          <div style={{ width: PW, height: PH }}>{L && <FlipPage page={L} side="left" />}</div>
          {/* right page */}
          <div style={{ width: PW, height: PH }}>{R && <FlipPage page={R} side="right" />}</div>
          {/* center gutter shadow */}
          <div style={{ position: 'absolute', left: PW - 12, top: 0, width: 24, height: '100%', background: 'linear-gradient(90deg, rgba(0,0,0,0.12), rgba(0,0,0,0) 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.12))', pointerEvents: 'none' }} />

          {/* turning leaf */}
          {turn && (
            <div style={{
              position: 'absolute', top: 0,
              left: turn.dir === 1 ? PW : 0, width: PW, height: PH,
              transformStyle: 'preserve-3d', transformOrigin: turn.dir === 1 ? 'left center' : 'right center',
              animation: `${turn.dir === 1 ? 'flipFwd' : 'flipBack'} 0.68s var(--ease-in-out) forwards`,
              zIndex: 5,
            }}>
              <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}>{frontPage && <FlipPage page={frontPage} side={turn.dir === 1 ? 'right' : 'left'} />}</div>
              <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>{backPage && <FlipPage page={backPage} side={turn.dir === 1 ? 'left' : 'right'} />}</div>
            </div>
          )}
        </div>
      </div>

      {/* controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <Ctrl onClick={() => go(-1)} disabled={spread === 0} label="Página anterior">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
        </Ctrl>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--ink-500)', minWidth: 92, textAlign: 'center' }}>
          {spread === 0 ? 'Portada' : `${spread * 2}–${Math.min(spread * 2 + 1, total - 1)}`} <span style={{ color: 'var(--ink-300)' }}>/ {total}</span>
        </span>
        <Ctrl onClick={() => go(1)} disabled={spread === maxSpread} label="Página siguiente">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
        </Ctrl>
        <span style={{ width: 1, height: 24, background: 'var(--color-border)', margin: '0 6px' }} />
        <Ctrl onClick={() => setZoom((z) => Math.max(1, z - 0.25))} disabled={zoom <= 1} label="Alejar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6"/></svg>
        </Ctrl>
        <Ctrl onClick={() => setZoom((z) => Math.min(2, z + 0.25))} disabled={zoom >= 2} label="Acercar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>
        </Ctrl>
        <Ctrl onClick={() => setFs(true)} label="Pantalla completa">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>
        </Ctrl>
      </div>
    </div>
  );

  return (
    <div>
      <style>{`
        @keyframes flipFwd { from { transform: rotateY(0deg);} to { transform: rotateY(-180deg);} }
        @keyframes flipBack { from { transform: rotateY(0deg);} to { transform: rotateY(180deg);} }
        @media (prefers-reduced-motion: reduce){ [style*="flipFwd"],[style*="flipBack"]{ animation-duration: 0.01s !important;} }
      `}</style>
      <div style={{ background: 'var(--paper-2)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'var(--space-7) var(--space-5)' }}>
        {stage}
      </div>

      {fs && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 600, background: 'rgba(20,20,40,0.94)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <button onClick={() => setFs(false)} aria-label="Cerrar" style={{ position: 'absolute', top: 24, right: 28, width: 44, height: 44, borderRadius: 'var(--radius-pill)', border: '1px solid rgba(255,255,255,0.3)', background: 'transparent', color: '#fff', cursor: 'pointer', fontSize: 20 }}>✕</button>
          <div style={{ transform: 'scale(1.45)' }}>{stage}</div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Flipbook });
