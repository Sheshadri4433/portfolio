import { useEffect, useRef } from 'react';

function NatureLeafCanvas({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;

    const leafColors = [
      'rgba(45, 106, 79, 0.32)',
      'rgba(82, 183, 136, 0.3)',
      'rgba(116, 198, 157, 0.34)',
      'rgba(182, 104, 60, 0.25)',
    ];

    const leaves = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 6,
      speedY: 0.3 + Math.random() * 0.45,
      speedX: -0.25 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      color: leafColors[i % leafColors.length],
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const drawLeaf = (l) => {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.moveTo(0, -l.size);
      ctx.quadraticCurveTo(l.size * 0.85, -l.size * 0.1, 0, l.size);
      ctx.quadraticCurveTo(-l.size * 0.85, -l.size * 0.1, 0, -l.size);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const l of leaves) {
        if (!reducedMotion) {
          l.y += l.speedY;
          l.x += l.speedX + Math.sin(l.y * 0.012) * 0.35;
          l.rot += l.rotSpeed;
          if (l.y > height + 20) {
            l.y = -20;
            l.x = Math.random() * width;
          }
          if (l.x > width + 20) l.x = -20;
          if (l.x < -20) l.x = width + 20;
        }
        drawLeaf(l);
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

function PineTree({ x, y, scale = 1, fill = '#2D6A4F' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fill={fill}>
      <rect x="-3" y="42" width="6" height="18" rx="2" fill="#3B4D3E" />
      <polygon points="0,-24 -22,12 22,12" />
      <polygon points="0,-6 -28,28 28,28" />
      <polygon points="0,12 -34,46 34,46" />
    </g>
  );
}

function RoundTree({ x, y, scale = 1, fill = '#40916C', shade = '#2D6A4F' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-4" y="22" width="8" height="32" rx="3" fill="#4A5D4E" />
      <circle cx="0" cy="4" r="24" fill={fill} />
      <circle cx="-16" cy="14" r="16" fill={shade} />
      <circle cx="16" cy="14" r="16" fill={fill} />
    </g>
  );
}

function PlantCluster({ x, y, scale = 1, flip = false }) {
  const dir = flip ? -1 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`}>
      <path d="M0,60 C-4,34 -18,16 -32,4 C-14,12 -4,26 0,48 Z" fill="#2D6A4F" />
      <path d="M0,60 C2,28 16,8 34,-6 C18,10 8,28 4,60 Z" fill="#40916C" />
      <path d="M0,60 C-14,42 -34,34 -48,32 C-28,38 -14,46 -2,60 Z" fill="#52B788" />
      <path d="M2,60 C16,42 32,34 46,32 C28,38 16,48 4,60 Z" fill="#3A7D5C" />
      <path d="M0,60 C0,32 -2,10 2,-12 C6,12 4,34 2,60 Z" fill="#1B4332" />
    </g>
  );
}

export function NatureBackdrop({ parallaxRef, reducedMotion }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, #F3F8F1 0%, #E7F1E4 48%, #D6E7D4 100%)',
      }}
    >
      {/* Warm morning sun glow */}
      <div
        className="absolute top-[8%] right-[12%] h-52 w-52 rounded-full opacity-75 blur-xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 245, 204, 0.95) 0%, rgba(253, 224, 150, 0.45) 55%, transparent 75%)',
        }}
      />

      <div ref={parallaxRef} className="absolute inset-0">
        {/* Distant Mountain Range */}
        <svg
          viewBox="0 0 1440 440"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[28rem] w-full opacity-35"
        >
          <defs>
            <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#84A98C" />
              <stop offset="100%" stopColor="#52796F" />
            </linearGradient>
            <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#52796F" />
              <stop offset="100%" stopColor="#2D6A4F" />
            </linearGradient>
          </defs>

          {/* Far tall peaks */}
          <path
            d="M0,300 L140,155 L270,255 L440,105 L610,245 L790,120 L965,250 L1145,95 L1315,235 L1440,165 L1440,440 L0,440 Z"
            fill="url(#mtnFar)"
          />
          {/* Subtle ridge snow/mist highlights */}
          <polygon points="440,105 405,152 442,140 478,158" fill="#F4F9F2" opacity="0.55" />
          <polygon points="790,120 755,165 795,154 830,170" fill="#F4F9F2" opacity="0.5" />
          <polygon points="1145,95 1105,148 1148,136 1188,154" fill="#F4F9F2" opacity="0.55" />

          {/* Midground forested mountain foothills */}
          <path
            d="M0,335 C180,260 340,320 520,270 C720,215 920,310 1120,255 C1270,215 1370,275 1440,255 L1440,440 L0,440 Z"
            fill="url(#mtnMid)"
          />
        </svg>

        {/* Trees & Plants Layer (keeps card readability high while framing the scene) */}
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="xMidYMax slice"
          className="absolute bottom-0 left-0 h-80 w-full opacity-40"
        >
          {/* Foreground rolling meadow ground */}
          <path
            d="M0,285 C280,235 560,310 880,265 C1140,230 1320,275 1440,260 L1440,360 L0,360 Z"
            fill="#2D6A4F"
          />

          {/* Left forest grove: pines + rounded trees */}
          <PineTree x={55} y={248} scale={1.15} fill="#1B4332" />
          <PineTree x={115} y={235} scale={1.35} fill="#2D6A4F" />
          <RoundTree x={180} y={246} scale={1.05} fill="#40916C" shade="#2D6A4F" />
          <PineTree x={245} y={258} scale={0.95} fill="#2D6A4F" />
          <RoundTree x={315} y={268} scale={0.8} fill="#52B788" shade="#40916C" />

          {/* Center-valley subtle distant trees */}
          <PineTree x={640} y={272} scale={0.68} fill="#356851" />
          <PineTree x={685} y={268} scale={0.78} fill="#2D6A4F" />
          <RoundTree x={745} y={276} scale={0.65} fill="#40916C" shade="#2D6A4F" />

          {/* Right forest grove */}
          <RoundTree x={1135} y={260} scale={0.85} fill="#52B788" shade="#40916C" />
          <PineTree x={1205} y={246} scale={1.05} fill="#2D6A4F" />
          <RoundTree x={1275} y={240} scale={1.15} fill="#40916C" shade="#2D6A4F" />
          <PineTree x={1355} y={228} scale={1.4} fill="#1B4332" />
          <PineTree x={1412} y={248} scale={1.1} fill="#2D6A4F" />

          {/* Foreground botanical plants & ferns */}
          <PlantCluster x={42} y={300} scale={1.05} />
          <PlantCluster x={145} y={308} scale={0.82} flip />
          <PlantCluster x={460} y={312} scale={0.72} />
          <PlantCluster x={965} y={312} scale={0.74} flip />
          <PlantCluster x={1285} y={306} scale={0.88} />
          <PlantCluster x={1395} y={298} scale={1.1} flip />
        </svg>
      </div>

      {/* Gently drifting leaves in the breeze */}
      <NatureLeafCanvas reducedMotion={reducedMotion} />
    </div>
  );
}
