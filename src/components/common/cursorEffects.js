/**
 * Theme-specific cursor particle configurations and canvas shape renderers.
 */

export const THEME_CURSOR_CONFIG = {
  'midnight-dark': {
    effect: 'fire',
    label: 'Fire & Embers',
    composite: 'lighter',
    colors: ['#FFF3B0', '#FFB703', '#FB5607', '#FF2A54'],
    coreColor: '#FFB703',
    ringBorder: 'rgba(251, 146, 60, 0.8)',
    ringGlow: 'rgba(251, 86, 7, 0.55)',
    hoverBg: 'rgba(249, 115, 22, 0.16)',
  },
  'minimal-light': {
    effect: 'sparkle',
    label: 'Ink Sparkles',
    composite: 'source-over',
    colors: ['#2563EB', '#0284C7', '#38BDF8', '#6366F1'],
    coreColor: '#2563EB',
    ringBorder: 'rgba(37, 99, 235, 0.75)',
    ringGlow: 'rgba(37, 99, 235, 0.35)',
    hoverBg: 'rgba(37, 99, 235, 0.12)',
  },
  'cyberpunk-neon': {
    effect: 'cyber',
    label: 'Cyber Shards',
    composite: 'lighter',
    colors: ['#00F0FF', '#FF2A85', '#A855F7', '#FACC15'],
    coreColor: '#00F0FF',
    ringBorder: 'rgba(0, 240, 255, 0.85)',
    ringGlow: 'rgba(255, 42, 133, 0.6)',
    hoverBg: 'rgba(0, 240, 255, 0.15)',
  },
  'anime-sunset': {
    effect: 'hearts',
    label: 'Hearts & Sakura',
    composite: 'source-over',
    colors: ['#E03E73', '#FF5D8F', '#FF85A1', '#FF9F1C'],
    coreColor: '#E03E73',
    ringBorder: 'rgba(224, 62, 115, 0.8)',
    ringGlow: 'rgba(255, 93, 143, 0.45)',
    hoverBg: 'rgba(224, 62, 115, 0.14)',
  },
  'space-galaxy': {
    effect: 'stars',
    label: 'Cosmic Stars',
    composite: 'lighter',
    colors: ['#F5F3FF', '#A78BFA', '#2DD4BF', '#FDE047'],
    coreColor: '#A78BFA',
    ringBorder: 'rgba(167, 139, 250, 0.85)',
    ringGlow: 'rgba(45, 212, 191, 0.5)',
    hoverBg: 'rgba(167, 139, 250, 0.16)',
  },
  nature: {
    effect: 'leaves',
    label: 'Botanical Leaves',
    composite: 'source-over',
    colors: ['#2D6A4F', '#40916C', '#74C69D', '#C97A40'],
    coreColor: '#2D6A4F',
    ringBorder: 'rgba(45, 106, 79, 0.78)',
    ringGlow: 'rgba(64, 145, 108, 0.35)',
    hoverBg: 'rgba(45, 106, 79, 0.13)',
  },
};

function drawStarPolygon(ctx, spikes, outerR, innerR) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(0, -outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(Math.cos(rot) * outerR, Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(Math.cos(rot) * innerR, Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawHeartPath(ctx, size) {
  const s = size * 0.9;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(s * 0.5, -s * 0.4, s * 1.35, s * 0.2, 0, s * 1.15);
  ctx.bezierCurveTo(-s * 1.35, s * 0.2, -s * 0.5, -s * 0.4, 0, s * 0.35);
  ctx.closePath();
}

function drawLeafPath(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.9, -size * 0.15, 0, size);
  ctx.quadraticCurveTo(-size * 0.9, -size * 0.15, 0, -size);
  ctx.closePath();
}

export function drawThemeParticle(ctx, p, config, progress) {
  const hex =
    config.effect === 'fire'
      ? config.colors[Math.min(config.colors.length - 1, Math.floor(progress * config.colors.length))]
      : p.color;

  const baseAlpha = config.composite === 'lighter' ? 0.75 : 0.72;
  const alpha = Math.max(0, (1 - progress) * baseAlpha);

  if (config.effect === 'fire') {
    const radius = Math.max(0.5, p.size * (1 - progress * 0.86));
    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 1.9);
    const alphaByte = Math.round(alpha * 210).toString(16).padStart(2, '0');
    const midByte = Math.round(alpha * 100).toString(16).padStart(2, '0');
    grad.addColorStop(0, `${hex}${alphaByte}`);
    grad.addColorStop(0.55, `${hex}${midByte}`);
    grad.addColorStop(1, `${hex}00`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius * 1.9, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = alpha;
  const scale = Math.max(0.2, 1 - progress * 0.65);
  ctx.scale(scale, scale);

  if (config.effect === 'hearts') {
    ctx.translate(0, -p.size * 0.5);
    drawHeartPath(ctx, p.size * 0.95);
    ctx.fillStyle = hex;
    ctx.shadowColor = hex;
    ctx.shadowBlur = 8;
    ctx.fill();
  } else if (config.effect === 'stars') {
    drawStarPolygon(ctx, p.variant ? 4 : 5, p.size * 1.05, p.size * 0.42);
    ctx.fillStyle = hex;
    ctx.shadowColor = hex;
    ctx.shadowBlur = 10;
    ctx.fill();
  } else if (config.effect === 'sparkle') {
    drawStarPolygon(ctx, 4, p.size * 0.95, p.size * 0.25);
    ctx.fillStyle = hex;
    ctx.fill();
  } else if (config.effect === 'cyber') {
    const s = p.size * 1.1;
    ctx.strokeStyle = hex;
    ctx.lineWidth = 1.6;
    ctx.shadowColor = hex;
    ctx.shadowBlur = 8;
    if (p.variant) {
      ctx.strokeRect(-s / 2, -s / 2, s, s);
    } else {
      ctx.fillStyle = hex;
      ctx.fillRect(-s * 0.35, -s * 0.35, s * 0.7, s * 0.7);
    }
  } else if (config.effect === 'leaves') {
    drawLeafPath(ctx, p.size * 0.95);
    ctx.fillStyle = hex;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -p.size * 0.7);
    ctx.lineTo(0, p.size * 0.7);
    ctx.stroke();
  }

  ctx.restore();
}
