import { useEffect, useRef } from 'react';

function AlmondPetalCanvas({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;

    const petalPalette = [
      'rgba(255, 138, 174, 0.55)',
      'rgba(255, 179, 202, 0.6)',
      'rgba(244, 114, 160, 0.48)',
      'rgba(255, 229, 236, 0.65)',
    ];

    const petals = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5.5 + Math.random() * 6.5,
      speedY: 0.4 + Math.random() * 0.65,
      speedX: -0.3 + Math.random() * 0.65,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.024,
      color: petalPalette[i % petalPalette.length],
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(p.size * 0.72, -p.size * 0.58, p.size * 1.12, p.size * 0.42, 0, p.size);
      ctx.bezierCurveTo(-p.size * 1.12, p.size * 0.42, -p.size * 0.72, -p.size * 0.58, 0, 0);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        if (!reducedMotion) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.y * 0.014) * 0.38;
          p.rot += p.rotSpeed;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;
        }
        drawPetal(p);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', onResize);
    render();

    return () => {
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

function BlossomCluster({ cx, cy, r = 24, tint = '#FF9EBB', highlight = '#FFE5EC' }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r} fill={tint} opacity="0.9" />
      <circle cx={-r * 0.55} cy={r * 0.2} r={r * 0.72} fill="#FF7AA8" opacity="0.82" />
      <circle cx={r * 0.55} cy={r * 0.15} r={r * 0.7} fill="#FFB3C9" opacity="0.88" />
      <circle cx={-r * 0.2} cy={-r * 0.45} r={r * 0.65} fill={highlight} opacity="0.82" />
      <circle cx={r * 0.35} cy={-r * 0.35} r={r * 0.55} fill="#FFC8DA" opacity="0.88" />
      {/* Tiny 5-petal blossom accents */}
      <circle cx={-r * 0.25} cy={0} r="2.2" fill="#FFF8FA" />
      <circle cx={r * 0.28} cy={-r * 0.15} r="2" fill="#FFE082" opacity="0.9" />
      <circle cx={0} cy={r * 0.3} r="1.8" fill="#FFF8FA" />
    </g>
  );
}

function AlmondTree({ x, y, scale = 1, flip = false }) {
  const dir = flip ? -1 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`}>
      {/* Graceful gnarled almond tree trunk & sweeping boughs */}
      <path
        d="M-12,180 C-10,125 -16,80 -6,35 C-2,15 -18,-18 -46,-44 C-26,-32 -12,-14 -4,4 C6,-26 24,-52 54,-68 C32,-44 18,-18 10,14 C28,2 50,-10 74,-12 C48,0 26,14 10,36 C8,85 12,130 16,180 Z"
        fill="#4E3044"
      />
      <path
        d="M-8,65 C-32,40 -58,28 -84,22 C-58,34 -34,48 -10,78 Z"
        fill="#5C3A50"
      />

      {/* Lush pink almond blossom canopy */}
      <BlossomCluster cx={-66} cy={14} r={28} tint="#FF9EBB" highlight="#FFE5EC" />
      <BlossomCluster cx={-40} cy={-44} r={34} tint="#FF85AA" highlight="#FFD6E4" />
      <BlossomCluster cx={8} cy={-62} r={38} tint="#FFA8C5" highlight="#FFF0F5" />
      <BlossomCluster cx={56} cy={-56} r={32} tint="#FF8CB2" highlight="#FFE2EB" />
      <BlossomCluster cx={76} cy={-8} r={29} tint="#FFB3C9" highlight="#FFF2F6" />
      <BlossomCluster cx={24} cy={-18} r={34} tint="#FF75A0" highlight="#FFD1DF" />
      <BlossomCluster cx={-18} cy={-8} r={30} tint="#FFA6C1" highlight="#FFE8EF" />
      <BlossomCluster cx={44} cy={22} r={24} tint="#FF94B5" highlight="#FFE4EC" />
    </g>
  );
}

export function SunsetAlmondBackdrop({ parallaxRef, reducedMotion }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, #FFF2EE 0%, #FFD9E2 44%, #F9BDD0 78%, #EEAAC6 100%)',
      }}
    >
      {/* Warm soft sunset glow */}
      <div
        className="absolute top-[10%] right-[14%] h-48 w-48 rounded-full opacity-80 blur-[3px]"
        style={{
          background:
            'radial-gradient(circle, #FFF8EB 12%, #FFB8A2 58%, rgba(255, 150, 175, 0) 74%)',
        }}
      />

      <div ref={parallaxRef} className="absolute inset-0">
        {/* Soft distant rose-plum hills */}
        <svg
          viewBox="0 0 1440 380"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-64 w-full opacity-35"
        >
          <path
            d="M0,255 C240,185 480,285 760,215 C1040,145 1260,235 1440,185 L1440,380 L0,380 Z"
            fill="#B7759B"
          />
          <path
            d="M0,305 C320,245 620,335 940,275 C1190,225 1335,280 1440,255 L1440,380 L0,380 Z"
            fill="#824B74"
          />
        </svg>

        {/* Blossoming Pink Almond Trees */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMax slice"
          className="absolute bottom-0 left-0 h-[24rem] w-full opacity-55"
        >
          {/* Distant horizon almond trees */}
          <AlmondTree x={315} y={320} scale={0.48} />
          <AlmondTree x={1110} y={315} scale={0.5} flip />

          {/* Main framing left & right pink almond trees */}
          <AlmondTree x={105} y={248} scale={1.15} />
          <AlmondTree x={1330} y={244} scale={1.18} flip />

          {/* Soft blossom-dusted ground line */}
          <path
            d="M0,375 C320,348 640,385 980,358 C1220,342 1360,364 1440,356 L1440,420 L0,420 Z"
            fill="#7B456D"
            opacity="0.7"
          />
        </svg>
      </div>

      <AlmondPetalCanvas reducedMotion={reducedMotion} />
    </div>
  );
}
