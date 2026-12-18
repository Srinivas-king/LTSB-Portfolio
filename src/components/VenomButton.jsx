import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DETECT_RADIUS = 132;
const DETACH_DISTANCE = 148;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Closest point on a rounded pill perimeter (axis-aligned rect with corner radius r)
 */
function closestPointOnPill(px, py, rect) {
  const rx = rect.height / 2;
  const innerLeft = rect.left + rx;
  const innerRight = rect.right - rx;
  const cy = rect.top + rect.height / 2;

  if (px >= innerLeft && px <= innerRight) {
    const edgeY = py < cy ? rect.top : rect.bottom;
    const ny = py < cy ? -1 : 1;
    const dist = py >= rect.top && py <= rect.bottom ? 0 : Math.abs(py - edgeY);
    return { x: px, y: edgeY, nx: 0, ny, dist, inside: dist === 0 };
  }

  const circleX = px < innerLeft ? innerLeft : innerRight;
  const dx = px - circleX;
  const dy = py - cy;
  const len = Math.hypot(dx, dy) || 1;
  const dist = Math.max(0, len - rx);
  return {
    x: circleX + (dx / len) * rx,
    y: cy + (dy / len) * rx,
    nx: dx / len,
    ny: dy / len,
    dist,
    inside: len <= rx,
  };
}

/**
 * True Symbiote-Tentacle Magnetic Emerald Button
 * - SVG feGaussianBlur + feColorMatrix gooey metaball overlay (pointer-events-none)
 * - Glossy 3D emerald pill (#064E3B, #065F46, #059669, #10B981, zero black)
 * - Elastic tendril reach (~132px), detach recoil, fading emerald droplets, and reabsorb ripple
 */
export default function VenomButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  type = 'button',
  disabled = false,
  interactive = true,
  onClick,
  className = '',
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const rawId = useId();
  const filterId = `venom-goo-${rawId.replace(/:/g, '')}`;
  const gradId = `venom-grad-${rawId.replace(/:/g, '')}`;

  const wrapRef = useRef(null);
  const pathRefs = useRef([null, null, null]);
  const dropletRefs = useRef([null, null, null, null, null]);
  const pillAnchorRef = useRef(null);
  const [rippleKey, setRippleKey] = useState(0);
  const [isNear, setIsNear] = useState(false);

  const stateRef = useRef({
    pointerX: -9999,
    pointerY: -9999,
    active: false,
    wasEngaged: false,
    rafId: null,
    // 3 tendrils with spring tip state
    tendrils: [
      { tipX: 0, tipY: 0, vx: 0, vy: 0, attached: false, phase: 0 },
      { tipX: 0, tipY: 0, vx: 0, vy: 0, attached: false, phase: 2.1 },
      { tipX: 0, tipY: 0, vx: 0, vy: 0, attached: false, phase: 4.2 },
    ],
    droplets: Array.from({ length: 5 }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 0,
      life: 0,
      maxLife: 1,
    })),
    tick: 0,
  });

  useEffect(() => {
    if (shouldReduceMotion || disabled || !interactive) return undefined;

    const PAD = 150;
    const s = stateRef.current;

    const spawnDroplets = (originX, originY, dirX, dirY) => {
      for (let i = 0; i < s.droplets.length; i += 1) {
        const angleSpread = (i - 2) * 0.42 + (Math.random() - 0.5) * 0.25;
        const cos = Math.cos(angleSpread);
        const sin = Math.sin(angleSpread);
        const rx = dirX * cos - dirY * sin;
        const ry = dirX * sin + dirY * cos;
        const speed = 1.4 + Math.random() * 2.1;
        s.droplets[i] = {
          x: originX,
          y: originY,
          vx: rx * speed,
          vy: ry * speed,
          r: 3 + Math.random() * 3.2,
          life: 1,
          maxLife: 0.032 + Math.random() * 0.016,
        };
      }
    };

    const step = () => {
      const wrap = wrapRef.current;
      if (!wrap) {
        s.rafId = null;
        return;
      }

      const rect = wrap.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        s.rafId = null;
        return;
      }

      // Sync SVG anchor pill to exact button dimensions
      if (pillAnchorRef.current) {
        pillAnchorRef.current.setAttribute('x', String(PAD));
        pillAnchorRef.current.setAttribute('y', String(PAD));
        pillAnchorRef.current.setAttribute('width', String(rect.width));
        pillAnchorRef.current.setAttribute('height', String(rect.height));
        pillAnchorRef.current.setAttribute('rx', String(rect.height / 2));
      }

      s.tick += 0.085;

      const edge = closestPointOnPill(s.pointerX, s.pointerY, rect);
      const engaged = !edge.inside && edge.dist <= DETECT_RADIUS;

      if (engaged !== s.wasEngaged) {
        if (!engaged && s.wasEngaged) {
          // Detach: emit droplets & trigger reabsorb ripple
          const localTipX = s.tendrils[0].tipX;
          const localTipY = s.tendrils[0].tipY;
          spawnDroplets(localTipX, localTipY, edge.nx || 0, edge.ny || -1);
          setRippleKey((k) => k + 1);
        }
        s.wasEngaged = engaged;
        setIsNear(engaged || edge.inside);
      }

      let anyMoving = engaged;

      // Tangent vector along pill edge for flanking tendrils
      const tx = -edge.ny;
      const ty = edge.nx;
      const localEdgeX = edge.x - rect.left + PAD;
      const localEdgeY = edge.y - rect.top + PAD;
      const localCursorX = s.pointerX - rect.left + PAD;
      const localCursorY = s.pointerY - rect.top + PAD;

      const offsets = [0, -14, 14];
      const baseWidths = [15, 9.5, 9.5];
      const reachScales = [0.84, 0.56, 0.52];

      for (let i = 0; i < 3; i += 1) {
        const t = s.tendrils[i];
        const anchorX = clamp(localEdgeX + tx * offsets[i], PAD + 6, PAD + rect.width - 6);
        const anchorY = clamp(localEdgeY + ty * offsets[i], PAD + 6, PAD + rect.height - 6);

        let targetX = anchorX;
        let targetY = anchorY;

        if (engaged && edge.dist < DETACH_DISTANCE) {
          const pull = reachScales[i];
          const sway = Math.sin(s.tick * 1.4 + t.phase) * (i === 0 ? 4 : 6);
          targetX = anchorX + (localCursorX - anchorX) * pull + tx * sway;
          targetY = anchorY + (localCursorY - anchorY) * pull + ty * sway;
          if (!t.attached) {
            t.tipX = anchorX;
            t.tipY = anchorY;
            t.attached = true;
          }
        } else {
          t.attached = false;
        }

        // Elastic spring physics (snappy whip-back on detach)
        const stiffness = t.attached ? 0.22 : 0.28;
        const damping = t.attached ? 0.68 : 0.58;
        t.vx = (t.vx + (targetX - t.tipX) * stiffness) * damping;
        t.vy = (t.vy + (targetY - t.tipY) * stiffness) * damping;
        t.tipX += t.vx;
        t.tipY += t.vy;

        const span = Math.hypot(t.tipX - anchorX, t.tipY - anchorY);
        if (span > 0.6 || Math.hypot(t.vx, t.vy) > 0.15) {
          anyMoving = true;
        }

        const pathEl = pathRefs.current[i];
        if (pathEl) {
          if (span < 1.2) {
            pathEl.setAttribute('d', '');
          } else {
            const dx = t.tipX - anchorX;
            const dy = t.tipY - anchorY;
            const len = Math.hypot(dx, dy) || 1;
            const px = -dy / len;
            const py = dx / len;
            const wBase = baseWidths[i];
            const wTip = Math.max(2.6, 5.2 - span * 0.018);

            // Organic curved Bezier tentacle silhouette
            const ctrlBend = Math.sin(s.tick + t.phase) * Math.min(9, span * 0.14);
            const midX = (anchorX + t.tipX) * 0.5 + px * ctrlBend;
            const midY = (anchorY + t.tipY) * 0.5 + py * ctrlBend;

            const b1x = anchorX + px * wBase;
            const b1y = anchorY + py * wBase;
            const b2x = anchorX - px * wBase;
            const b2y = anchorY - py * wBase;

            const t1x = t.tipX + px * wTip;
            const t1y = t.tipY + py * wTip;
            const t2x = t.tipX - px * wTip;
            const t2y = t.tipY - py * wTip;

            const c1x = midX + px * (wBase * 0.38);
            const c1y = midY + py * (wBase * 0.38);
            const c2x = midX - px * (wBase * 0.38);
            const c2y = midY - py * (wBase * 0.38);

            const dPath = [
              `M ${b1x.toFixed(1)} ${b1y.toFixed(1)}`,
              `Q ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${t1x.toFixed(1)} ${t1y.toFixed(1)}`,
              `A ${wTip.toFixed(1)} ${wTip.toFixed(1)} 0 0 1 ${t2x.toFixed(1)} ${t2y.toFixed(1)}`,
              `Q ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${b2x.toFixed(1)} ${b2y.toFixed(1)}`,
              'Z',
            ].join(' ');

            pathEl.setAttribute('d', dPath);
          }
        }
      }

      // Animate fading emerald droplets
      for (let i = 0; i < s.droplets.length; i += 1) {
        const drop = s.droplets[i];
        const el = dropletRefs.current[i];
        if (drop.life > 0) {
          anyMoving = true;
          drop.x += drop.vx;
          drop.y += drop.vy;
          drop.vx *= 0.93;
          drop.vy *= 0.93;
          drop.life = Math.max(0, drop.life - drop.maxLife);
          if (el) {
            el.setAttribute('cx', drop.x.toFixed(1));
            el.setAttribute('cy', drop.y.toFixed(1));
            el.setAttribute('r', (drop.r * drop.life).toFixed(2));
            el.setAttribute('opacity', drop.life.toFixed(2));
          }
        } else if (el) {
          el.setAttribute('r', '0');
          el.setAttribute('opacity', '0');
        }
      }

      if (anyMoving) {
        s.rafId = requestAnimationFrame(step);
      } else {
        s.rafId = null;
      }
    };

    const ensureLoop = () => {
      if (s.rafId === null) {
        s.rafId = requestAnimationFrame(step);
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      s.pointerX = e.clientX;
      s.pointerY = e.clientY;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const edge = closestPointOnPill(e.clientX, e.clientY, rect);
      if (edge.dist <= DETECT_RADIUS + 30 || s.wasEngaged) {
        ensureLoop();
      }
    };

    const resetPointer = () => {
      s.pointerX = -9999;
      s.pointerY = -9999;
      s.wasEngaged = false;
      setIsNear(false);
      for (let i = 0; i < s.tendrils.length; i += 1) {
        s.tendrils[i].attached = false;
      }
      if (s.wasEngaged || s.rafId !== null) ensureLoop();
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') resetPointer();
    };

    const onPointerUp = (e) => {
      if (e.pointerType === 'touch') resetPointer();
    };

    const onScrollOrLeave = () => {
      s.pointerX = -9999;
      s.pointerY = -9999;
      if (s.wasEngaged) ensureLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('touchstart', resetPointer, { passive: true });
    window.addEventListener('scroll', onScrollOrLeave, { passive: true });
    document.addEventListener('mouseleave', onScrollOrLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('touchstart', resetPointer);
      window.removeEventListener('scroll', onScrollOrLeave);
      document.removeEventListener('mouseleave', onScrollOrLeave);
      if (s.rafId !== null) {
        cancelAnimationFrame(s.rafId);
        s.rafId = null;
      }
    };
  }, [shouldReduceMotion, disabled, interactive]);

  const variantConfig = {
    primary: {
      surface:
        'bg-gradient-to-b from-[#059669] via-[#065F46] to-[#064E3B] shadow-[0_14px_28px_-8px_rgba(6,95,70,0.48),0_4px_12px_-2px_rgba(16,185,129,0.28)] hover:shadow-[0_18px_36px_-8px_rgba(5,150,105,0.58)]',
      rim: 'border-emerald-200/40',
      gooStart: '#10B981',
      gooMid: '#059669',
      gooEnd: '#064E3B',
    },
    secondary: {
      surface:
        'bg-gradient-to-b from-[#10B981] via-[#059669] to-[#065F46] shadow-[0_14px_28px_-8px_rgba(5,150,105,0.42),0_4px_12px_-2px_rgba(16,185,129,0.26)] hover:shadow-[0_18px_36px_-8px_rgba(16,185,129,0.54)]',
      rim: 'border-white/45',
      gooStart: '#34D399',
      gooMid: '#10B981',
      gooEnd: '#059669',
    },
    prominent: {
      surface:
        'bg-gradient-to-r from-[#047857] via-[#059669] to-[#047857] ring-2 ring-[#10B981]/35 shadow-[0_14px_32px_-8px_rgba(5,150,105,0.52),0_0_20px_-4px_rgba(16,185,129,0.38)] hover:shadow-[0_18px_38px_-6px_rgba(5,150,105,0.62)]',
      rim: 'border-emerald-100/50',
      gooStart: '#10B981',
      gooMid: '#059669',
      gooEnd: '#047857',
    },
  };

  const cfg = variantConfig[variant] || variantConfig.primary;

  const sizeClasses = {
    md: 'px-6 py-3 text-sm',
    sm: 'px-5 py-2.5 text-xs',
    nav: 'whitespace-nowrap px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 md:px-3 md:text-[11px] lg:px-4 lg:text-[13px]',
  };

  const buttonClasses = [
    'group relative z-10 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold text-white',
    sizeClasses[size] || sizeClasses.md,
    'transition-[box-shadow,filter] duration-300 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-white',
    'disabled:cursor-not-allowed disabled:opacity-60',
    cfg.surface,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const innerContent = (
    <>
      {/* Glossy 3D mint/white top specular highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0.5 h-[42%] rounded-full bg-gradient-to-b from-white/35 via-emerald-100/12 to-transparent"
      />
      {/* Crisp inner border rim */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-px rounded-full border ${cfg.rim}`}
      />
      {/* Reabsorb ripple pulse */}
      {!shouldReduceMotion && rippleKey > 0 && (
        <motion.span
          key={rippleKey}
          aria-hidden="true"
          initial={{ scale: 0.72, opacity: 0.55 }}
          animate={{ scale: 1.35, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#A7F3D0]/80"
        />
      )}
      {/* Specular sweep on hover */}
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
        />
      )}
      {/* Un-blurred crisp text & icon layer */}
      <span className="relative z-20 inline-flex items-center justify-center gap-2 drop-shadow-[0_1px_1px_rgba(6,78,59,0.35)]">
        {children}
      </span>
    </>
  );

  const springTransition = {
    type: 'spring',
    stiffness: 400,
    damping: 25,
    mass: 0.75,
  };

  return (
    <span ref={wrapRef} className="relative inline-flex items-center justify-center overflow-visible">
      {/* SVG Gooey Symbiote-Tentacle Overlay (strictly pointer-events-none, zero black) */}
      {!shouldReduceMotion && !disabled && interactive && (
        <svg
          aria-hidden="true"
          className={`pointer-events-none absolute z-0 overflow-visible transition-opacity duration-200 ${
            isNear ? 'opacity-100' : 'opacity-90'
          }`}
          style={{
            left: '-150px',
            top: '-150px',
            width: 'calc(100% + 300px)',
            height: 'calc(100% + 300px)',
          }}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={cfg.gooStart} />
              <stop offset="55%" stopColor={cfg.gooMid} />
              <stop offset="100%" stopColor={cfg.gooEnd} />
            </linearGradient>
            <filter id={filterId} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -8"
                result="goo"
              />
            </filter>
          </defs>

          <g filter={`url(#${filterId})`} fill={`url(#${gradId})`}>
            <rect ref={pillAnchorRef} x="150" y="150" width="0" height="0" rx="24" />
            <path ref={(el) => { pathRefs.current[0] = el; }} d="" />
            <path ref={(el) => { pathRefs.current[1] = el; }} d="" />
            <path ref={(el) => { pathRefs.current[2] = el; }} d="" />
            {Array.from({ length: 5 }).map((_, idx) => (
              <circle
                key={idx}
                ref={(el) => { dropletRefs.current[idx] = el; }}
                cx="0"
                cy="0"
                r="0"
                opacity="0"
              />
            ))}
          </g>
        </svg>
      )}

      {href ? (
        <motion.a
          href={href}
          download={download}
          onClick={onClick}
          className={buttonClasses}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.025, y: -1.5 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.965, y: 0 }}
          transition={springTransition}
          {...rest}
        >
          {innerContent}
        </motion.a>
      ) : (
        <motion.button
          type={type}
          disabled={disabled}
          onClick={onClick}
          className={buttonClasses}
          whileHover={shouldReduceMotion || disabled ? undefined : { scale: 1.025, y: -1.5 }}
          whileTap={shouldReduceMotion || disabled ? undefined : { scale: 0.965, y: 0 }}
          transition={springTransition}
          {...rest}
        >
          {innerContent}
        </motion.button>
      )}
    </span>
  );
}
