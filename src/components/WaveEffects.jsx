import { useEffect, useRef } from 'react';

export function WaveCanvas({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let width = 0;
    let height = 0;
    let phase = 0;
    let mouseYRatio = 0.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 640;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.height > 0) {
        mouseYRatio = Math.max(0.15, Math.min(0.85, (e.clientY - rect.top) / rect.height));
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const waves = [
      {
        amplitude: 30,
        frequency: 0.008,
        speed: 0.02,
        offset: 0,
        colorDark: 'rgba(139, 92, 246, 0.20)',
        colorLight: 'rgba(124, 58, 237, 0.16)',
      },
      {
        amplitude: 38,
        frequency: 0.006,
        speed: 0.014,
        offset: 2.1,
        colorDark: 'rgba(245, 158, 11, 0.14)',
        colorLight: 'rgba(217, 119, 6, 0.12)',
      },
      {
        amplitude: 24,
        frequency: 0.011,
        speed: 0.024,
        offset: 4.2,
        colorDark: 'rgba(16, 185, 129, 0.15)',
        colorLight: 'rgba(5, 150, 105, 0.12)',
      },
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      phase += 1;

      waves.forEach((wave, idx) => {
        ctx.beginPath();
        const baseY = height * (0.48 + (mouseYRatio - 0.5) * 0.2 + (idx - 1) * 0.06);
        ctx.moveTo(0, baseY);

        for (let x = 0; x <= width; x += 12) {
          const y =
            baseY +
            Math.sin(x * wave.frequency + phase * wave.speed + wave.offset) * wave.amplitude +
            Math.cos(x * wave.frequency * 0.5 - phase * wave.speed * 0.7) * (wave.amplitude * 0.45);
          ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isDark ? wave.colorDark : wave.colorLight;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      });

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function WaveDivider({ flip = false, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <div className="relative h-16 w-[200%] sm:h-24">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="animate-wave-slow absolute inset-0 h-full w-full text-violet-500/12 dark:text-violet-400/12"
        >
          <path
            fill="currentColor"
            d="M0,48 C240,110 480,-10 720,48 C960,106 1200,10 1440,48 L1440,120 L0,120 Z"
          />
        </svg>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="animate-wave-fast absolute inset-0 h-full w-full text-amber-500/10 dark:text-emerald-400/10"
        >
          <path
            fill="currentColor"
            d="M0,72 C320,10 640,118 960,54 C1180,10 1320,64 1440,72 L1440,120 L0,120 Z"
          />
        </svg>
      </div>
    </div>
  );
}
