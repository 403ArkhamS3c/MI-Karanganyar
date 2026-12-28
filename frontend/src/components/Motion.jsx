import { useEffect, useRef } from 'react';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

/** Wrapper yang memunculkan konten secara bertahap saat masuk viewport. */
export function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  variant = 'up',
  style,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Efek magnet mengikuti kursor untuk tombol/link (desktop saja). */
export function Magnetic({ children, className = '', strength = 12 }) {
  const ref = useRef(null);

  function handleMove(event) {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    el.style.transform = `translate3d(${(x * strength).toFixed(1)}px, ${(y * strength).toFixed(1)}px, 0)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (el) el.style.transform = '';
  }

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </span>
  );
}

/** Animasi teks per karakter (dipakai untuk headline). */
export function SplitText({ text, className = '', delay = 0, step = 32 }) {
  const words = String(text).split(' ');
  return (
    <span className={`split-text ${className}`.trim()} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          className="split-word"
          aria-hidden="true"
          style={{
            marginRight: wordIndex < words.length - 1 ? '0.26em' : undefined,
          }}
        >
          {word.split('').map((char, charIndex) => (
            <span
              key={`${char}-${charIndex}`}
              className="split-char"
              style={{
                '--char-delay': `${delay + (wordIndex * 2.4 + charIndex) * step}ms`,
              }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/** Angka yang naik dari 0 saat pertama kali tampil. */
export function CountUp({ value, suffix = '', duration = 1100, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const target = Number(value);
    if (!Number.isFinite(target) || prefersReducedMotion()) {
      el.textContent = `${value ?? '—'}${suffix}`;
      return undefined;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = `${Math.round(target * eased).toLocaleString('id-ID')}${suffix}`;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {value ?? '—'}
      {suffix}
    </span>
  );
}

/** Layer parallax ringan berbasis scroll (translateY via CSS variable). */
export function Parallax({ children, className = '', speed = 0.1, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      if (rect.bottom < -240 || rect.top > viewport + 240) return;
      const offset = -(rect.top + rect.height / 2 - viewport / 2) * speed;
      el.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    requestUpdate();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`parallax ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

/** Indikator progres baca di bagian paling atas halaman. */
export function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    requestUpdate();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
