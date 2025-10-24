// Theme initialization
(function initTheme() {
  const key = 'pref-theme';
  const stored = localStorage.getItem(key);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();

// Utilities
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  for (const child of children.flat()) {
    if (child == null) continue;
    node.append(child.nodeType ? child : document.createTextNode(child));
  }
  return node;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 1600);
}

// Pattern generator (backgrounds)
let fixedCategories = ['All','Colors','Gradients','Geometric','Decorative','Effects','HTML','Favorites'];

// Favorites persistence
const FAV_KEY = 'pc-favorites';
const favorites = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
function saveFavorites() { localStorage.setItem(FAV_KEY, JSON.stringify([...favorites])); }

// Search state
let searchQuery = '';
function debounce(fn, t = 250) { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), t); }; }

function pattern(id, name, category, css, tw, description) {
  return { id, name, category, type: 'bg', cssSnippet: css.trim(), tailwindSnippet: tw.trim(), description };
}

function makeGradientPatterns() {
  const pairs = [
    ['#6366f1','#22d3ee'],
    ['#f43f5e','#f59e0b'],
    ['#10b981','#14b8a6'],
    ['#3b82f6','#8b5cf6'],
    ['#ef4444','#f59e0b'],
    ['#06b6d4','#9333ea'],
  ];
  const angles = [45, 60, 90, 120, 135, 160];
  const list = [];
  let i = 0;
  for (const [a, b] of pairs) {
    for (const ang of angles) {
      const css = `background: linear-gradient(${ang}deg, ${a}, ${b});`;
      const tw = `bg-[linear-gradient(${ang}deg,${a},${b})]`;
      list.push(pattern(`grad-${i++}`, `Gradient ${i}`, 'Gradients', css, tw, 'Linear gradient background'));
    }
  }
  return list;
}

function makeModernGradientMixes() {
  const pairs = [
    ['#0EA5E9','#22C55E'], // sky -> green
    ['#9333EA','#F43F5E'], // violet -> rose
    ['#F59E0B','#10B981'], // amber -> emerald
    ['#3B82F6','#06B6D4'], // blue -> cyan
    ['#8B5CF6','#EC4899'], // violet -> pink
    ['#14B8A6','#84CC16'], // teal -> lime
    ['#EF4444','#F59E0B'], // red -> amber
    ['#6366F1','#22D3EE'], // indigo -> cyan
    ['#0EA5E9','#A78BFA'], // sky -> violet
    ['#10B981','#3B82F6'], // emerald -> blue
    ['#F43F5E','#06B6D4'], // rose -> cyan
    ['#F97316','#84CC16'], // orange -> lime
  ];
  const list = [];
  let i = 0;
  for (const [a,b] of pairs) {
    const css = `background: linear-gradient(135deg, ${a}, ${b});`;
    const tw = `bg-[linear-gradient(135deg,${a},${b})]`;
    list.push(pattern(`modern-mix-${i++}`, `${a} → ${b}`, 'Gradients', css, tw, 'Modern two-color mix'));
  }
  return list;
}

function makeGlassPatterns() {
  const items = [
    {
      id: 'glass-frosty-blue', name: 'Frosty Blue',
      css: 'background: rgba(173,216,230,0.2); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);',
      tw: 'bg-[rgba(173,216,230,0.2)] backdrop-blur-md border border-[rgba(255,255,255,0.2)]'
    },
    {
      id: 'glass-soft-pink', name: 'Soft Pink',
      css: 'background: rgba(255,182,193,0.2); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.25);',
      tw: 'bg-[rgba(255,182,193,0.2)] backdrop-blur-lg border border-[rgba(255,255,255,0.25)]'
    },
    {
      id: 'glass-aqua-mint', name: 'Aqua Mint',
      css: 'background: rgba(127,255,212,0.15); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.2);',
      tw: 'bg-[rgba(127,255,212,0.15)] backdrop-blur-sm border border-[rgba(255,255,255,0.2)]'
    },
    {
      id: 'glass-violet-glow', name: 'Violet Glow',
      css: 'background: rgba(138,43,226,0.2); backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,0.3);',
      tw: 'bg-[rgba(138,43,226,0.2)] backdrop-blur-xl border border-[rgba(255,255,255,0.3)]'
    },
    {
      id: 'glass-sunset-peach', name: 'Sunset Peach',
      css: 'background: rgba(255,160,122,0.25); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);',
      tw: 'bg-[rgba(255,160,122,0.25)] backdrop-blur-md border border-[rgba(255,255,255,0.2)]'
    },
    {
      id: 'glass-neon-cyan', name: 'Neon Cyan',
      css: 'background: rgba(0,255,255,0.2); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.25);',
      tw: 'bg-[rgba(0,255,255,0.2)] backdrop-blur-lg border border-[rgba(255,255,255,0.25)]'
    },
    {
      id: 'glass-lavender-mist', name: 'Lavender Mist',
      css: 'background: rgba(230,230,250,0.2); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);',
      tw: 'bg-[rgba(230,230,250,0.2)] backdrop-blur-md border border-[rgba(255,255,255,0.2)]'
    },
    {
      id: 'glass-coral-glass', name: 'Coral Glass',
      css: 'background: rgba(255,127,80,0.2); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.25);',
      tw: 'bg-[rgba(255,127,80,0.2)] backdrop-blur-lg border border-[rgba(255,255,255,0.25)]'
    },
    {
      id: 'glass-emerald-frost', name: 'Emerald Frost',
      css: 'background: rgba(0,128,0,0.15); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);',
      tw: 'bg-[rgba(0,128,0,0.15)] backdrop-blur-md border border-[rgba(255,255,255,0.2)]'
    },
    {
      id: 'glass-deep-ocean', name: 'Deep Ocean',
      css: 'background: rgba(0,0,128,0.2); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.25);',
      tw: 'bg-[rgba(0,0,128,0.2)] backdrop-blur-lg border border-[rgba(255,255,255,0.25)]'
    }
  ];
  // Additional modern glass variants
  const more = [
    { id: 'glass-slate-icy', name: 'Icy Slate', css: 'background: rgba(148,163,184,0.16); backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,0.18);', tw: 'bg-[rgba(148,163,184,0.16)] backdrop-blur-xl border border-[rgba(255,255,255,0.18)]' },
    { id: 'glass-azure-fade', name: 'Azure Fade', css: 'background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(34,211,238,0.15)); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.22);', tw: 'bg-[linear-gradient(135deg,rgba(59,130,246,0.15),rgba(34,211,238,0.15))] backdrop-blur-lg border border-[rgba(255,255,255,0.22)]' },
    { id: 'glass-rose-frost', name: 'Rose Frost', css: 'background: rgba(244,114,182,0.18); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);', tw: 'bg-[rgba(244,114,182,0.18)] backdrop-blur-md border border-[rgba(255,255,255,0.2)]' },
    { id: 'glass-lime-tint', name: 'Lime Tint', css: 'background: rgba(163,230,53,0.14); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.2);', tw: 'bg-[rgba(163,230,53,0.14)] backdrop-blur-lg border border-[rgba(255,255,255,0.2)]' },
    { id: 'glass-night', name: 'Night Glass', css: 'background: rgba(15,23,42,0.35); backdrop-filter: blur(10px); border: 1px solid rgba(148,163,184,0.25);', tw: 'bg-[rgba(15,23,42,0.35)] backdrop-blur-md border border-[rgba(148,163,184,0.25)]' },
    { id: 'glass-sunrise', name: 'Sunrise Glass', css: 'background: linear-gradient(135deg, rgba(255,184,108,0.18), rgba(255,99,132,0.18)); backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,0.22);', tw: 'bg-[linear-gradient(135deg,rgba(255,184,108,0.18),rgba(255,99,132,0.18))] backdrop-blur-xl border border-[rgba(255,255,255,0.22)]' },
    { id: 'glass-mint-violet', name: 'Mint Violet Glass', css: 'background: linear-gradient(135deg, rgba(16,185,129,0.16), rgba(139,92,246,0.16)); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.2);', tw: 'bg-[linear-gradient(135deg,rgba(16,185,129,0.16),rgba(139,92,246,0.16))] backdrop-blur-lg border border-[rgba(255,255,255,0.2)]' },
    { id: 'glass-carbon', name: 'Carbon Glass', css: 'background: rgba(24,24,27,0.4); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.12);', tw: 'bg-[rgba(24,24,27,0.4)] backdrop-blur-2xl border border-[rgba(255,255,255,0.12)]' }
  ];
  return items.concat(more).map(x => pattern(x.id, x.name, 'Effects', x.css, x.tw, 'Glassmorphic background'));
}

function makeColorPatterns() {
  const solids = [
    '#FF00FF','#00FFFF','#39FF14','#FF3131','#F9FF00','#00F5A0','#FF6EC7','#6C63FF','#00A8E8','#FF8C00',
    '#FF9A8B','#FF6A88','#D76D77','#3A1C71','#FFB347','#FFCC33','#FAD0C4','#FFD1FF','#FBAB7E','#F7CE68',
    '#00C9A7','#92FE9D','#00F5D4','#0A81AB','#48CAE4','#90E0EF','#CAF0F8','#ADE8F4','#4BC6B9','#1A535C',
    '#FFC6FF','#BDB2FF','#A0C4FF','#9BF6FF','#CAFFBF','#FDFFB6','#FFD6A5','#FFADAD','#E4C1F9','#FDE2E4',
    '#0F0E17','#FF8906','#F25F4C','#E53170','#7F5AF0','#2CB67D','#3DA9FC','#A786DF','#FFFFFE','#242629',
    '#E3FDFD','#CBF1F5','#A6E3E9','#71C9CE','#1C2541','#3A506B','#5BC0BE','#6FFFE9','#9BF6FF','#E0FBFC',
    '#EEE6CE'
  ];
  const gradients = [
    ['#FF9A9E','#FAD0C4'],
    ['#A18CD1','#FBC2EB'],
    ['#F6D365','#FDA085'],
    ['#96E6A1','#D4FC79'],
    ['#84FAB0','#8FD3F4'],
    ['#FCCB90','#D57EEB'],
    ['#FECFEF','#E0C3FC'],
    ['#FBC2EB','#A6C1EE'],
    ['#FFDEE9','#B5FFFC'],
    ['#C9FFBF','#FFAFBD']
  ];

  const list = [];
  let i = 0;
  for (const hex of solids) {
    const id = `color-${hex.replace('#','').toLowerCase()}`;
    const css = `background: ${hex};`;
    const tw = `bg-[${hex}]`;
    list.push(pattern(id, hex, 'Colors', css, tw, 'Solid color'));
  }
  for (const [a,b] of gradients) {
    const css = `background: linear-gradient(135deg, ${a}, ${b});`;
    const tw = `bg-[linear-gradient(135deg,${a},${b})]`;
    list.push(pattern(`color-grad-${i++}`, `${a} → ${b}`, 'Colors', css, tw, 'Gradient pair'));
  }
  return list;
}

function makeGeometricPatterns() {
  const list = [];
  let i = 0;
  // Stripes
  const stripeAngles = [45, 90, 135];
  for (const ang of stripeAngles) {
    const css = `background: repeating-linear-gradient(${ang}deg, rgba(255,255,255,0.08) 0 10px, transparent 10px 20px);`;
    const tw = `bg-[repeating-linear-gradient(${ang}deg,rgba(255,255,255,0.08)_0_10px,transparent_10px_20px)]`;
    list.push(pattern(`geo-stripe-${i++}`, `Stripes ${ang}°`, 'Geometric', css, tw, 'Repeating stripes'));
  }
  // Checkerboard
  const cssCheck = `background:
    linear-gradient(45deg, rgba(255,255,255,.08) 25%, transparent 25%) -10px 0/20px 20px,
    linear-gradient(45deg, transparent 75%, rgba(255,255,255,.08) 75%) -10px 0/20px 20px,
    linear-gradient(45deg, transparent 75%, rgba(255,255,255,.08) 75%) 0px 0/20px 20px,
    linear-gradient(45deg, rgba(255,255,255,.08) 25%, transparent 25%) 0px 0/20px 20px;`;
  const twCheck = `bg-[linear-gradient(45deg,rgba(255,255,255,.08)_25%,transparent_25%)]
  bg-[-10px_0/20px_20px] 
  [background-image:linear-gradient(45deg,transparent_75%,rgba(255,255,255,.08)_75%),linear-gradient(45deg,transparent_75%,rgba(255,255,255,.08)_75%),linear-gradient(45deg,rgba(255,255,255,.08)_25%,transparent_25%)]`;
  list.push(pattern(`geo-check`, 'Checkerboard', 'Geometric', cssCheck, twCheck, 'Checkerboard pattern'));
  // Dots
  const cssDots = `background:
    radial-gradient(circle 2px at 10px 10px, rgba(255,255,255,.12) 98%, transparent 100%) 0 0/20px 20px,
    radial-gradient(circle 2px at 0 0, rgba(255,255,255,.06) 98%, transparent 100%) 10px 10px/20px 20px;`;
  const twDots = `bg-[radial-gradient(circle_2px_at_10px_10px,rgba(255,255,255,.12)_98%,transparent_100%)] bg-[length:20px_20px]
  [background-image:radial-gradient(circle_2px_at_0_0,rgba(255,255,255,.06)_98%,transparent_100%)] [background-size:20px_20px] [background-position:10px_10px]`;
  list.push(pattern(`geo-dots`, 'Dots Grid', 'Geometric', cssDots, twDots, 'Dual-layer dot grid'));
  return list;
}

function makeDecorativePatterns() {
  const list = [];
  let i = 0;
  // Conic burst
  const cssConic = `background: conic-gradient(from 0deg, rgba(255,255,255,.12), transparent 30%, rgba(255,255,255,.12) 60%, transparent 90%);`;
  const twConic = `bg-[conic-gradient(from_0deg,rgba(255,255,255,.12),transparent_30%,rgba(255,255,255,.12)_60%,transparent_90%)]`;
  list.push(pattern(`decor-conic-${i++}`, 'Conic Burst', 'Decorative', cssConic, twConic, 'Radiating conic gradient'));
  // Vignette
  const cssVignette = `background: radial-gradient(800px 400px at 50% 0%, rgba(255,255,255,.08), transparent 60%), radial-gradient(800px 400px at 50% 100%, rgba(0,0,0,.35), transparent 60%);`;
  const twVignette = `bg-[radial-gradient(800px_400px_at_50%_0%,rgba(255,255,255,.08),transparent_60%),radial-gradient(800px_400px_at_50%_100%,rgba(0,0,0,.35),transparent_60%)]`;
  list.push(pattern(`decor-vignette-${i++}`, 'Vignette Glow', 'Decorative', cssVignette, twVignette, 'Top glow and bottom shadow'));
  // Grid overlay
  const cssGrid = `background:
    linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px) 0 0/24px 24px,
    linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px) 0 0/24px 24px;`;
  const twGrid = `bg-[linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:24px_24px] [background-position:0_0]
  [background-image:linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)]`;
  list.push(pattern(`decor-grid-${i++}`, 'Subtle Grid', 'Decorative', cssGrid, twGrid, 'Light grid overlay'));
  return list;
}

function makeEffectPatterns() {
  const list = [];
  let i = 0;
  // Diagonal shine overlay
  const cssShine = `background:
    linear-gradient(135deg, rgba(255,255,255,.14), rgba(255,255,255,0) 40%),
    linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,0));`;
  const twShine = `bg-[linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,0)_40%),linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,0))]`;
  list.push(pattern(`fx-shine-${i++}`, 'Shimmer', 'Effects', cssShine, twShine, 'Shimmer overlay'));
  // Soft noise-like specks using tiny radial gradients
  const cssNoise = `background:
    radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,.10) 99%, transparent 100%) 0 0/8px 8px,
    radial-gradient(1px 1px at 70% 80%, rgba(255,255,255,.10) 99%, transparent 100%) 0 0/10px 10px;`;
  const twNoise = `bg-[radial-gradient(1px_1px_at_10%_20%,rgba(255,255,255,.10)_99%,transparent_100%)] bg-[length:8px_8px]
  [background-image:radial-gradient(1px_1px_at_70%_80%,rgba(255,255,255,.10)_99%,transparent_100%)] [background-size:10px_10px]`;
  list.push(pattern(`fx-noise-${i++}`, 'Speckle', 'Effects', cssNoise, twNoise, 'Subtle speckle overlay'));
  // Spotlight
  const cssSpot = `background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.20), transparent 40%), radial-gradient(circle at 70% 70%, rgba(255,255,255,.12), transparent 35%);`;
  const twSpot = `bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.20),transparent_40%),radial-gradient(circle_at_70%_70%,rgba(255,255,255,.12),transparent_35%)]`;
  list.push(pattern(`fx-spot-${i++}`, 'Spotlights', 'Effects', cssSpot, twSpot, 'Dual radial spotlights'));
  return list;
}

// User-requested background patterns
function makeUserRequestedPatterns() {
  const list = [];
  list.push(pattern('u-grad-violet-top', 'Violet Top Radial', 'Gradients',
    'background: radial-gradient(circle at top, #a78bfa, #6366f1);',
    "bg-[radial-gradient(circle_at_top,#a78bfa,#6366f1)]",
    'Radial gradient from top'));
  list.push(pattern('u-grad-sunset', 'Sunset', 'Gradients',
    'background: linear-gradient(135deg, #f97316, #f43f5e);',
    "bg-[linear-gradient(135deg,#f97316,#f43f5e)]",
    'Warm sunset gradient'));
  list.push(pattern('u-grad-ocean', 'Ocean', 'Gradients',
    'background: linear-gradient(135deg, #06b6d4, #3b82f6);',
    "bg-[linear-gradient(135deg,#06b6d4,#3b82f6)]",
    'Cool ocean gradient'));
  list.push(pattern('u-geo-grid', 'Geometric Grid', 'Geometric',
    'background: repeating-linear-gradient(45deg, #e2e8f0 0px, #e2e8f0 10px, transparent 10px, transparent 20px);',
    "bg-[repeating-linear-gradient(45deg,#e2e8f0_0px,#e2e8f0_10px,transparent_10px,transparent_20px)]",
    'Repeating grid lines'));
  list.push(pattern('u-dots', 'Dots Pattern', 'Geometric',
    'background: radial-gradient(#94a3b8 1px, transparent 1px); background-size: 20px 20px;',
    "bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:20px_20px]",
    'Dot matrix pattern'));
  list.push(pattern('u-wave', 'Wave Pattern', 'Decorative',
    'background: repeating-linear-gradient(90deg, #a5b4fc 0px, #c7d2fe 25px, #a5b4fc 50px);',
    "bg-[repeating-linear-gradient(90deg,#a5b4fc_0px,#c7d2fe_25px,#a5b4fc_50px)]",
    'Horizontal wave stripes'));
  // Requested extra gradients (135deg)
  const reqPairs = [
    ['#D4FC79','#96E6A1'],
    ['#43C6AC','#F8FFAE'],
    ['#F7971E','#FFD200'],
    ['#4568DC','#B06AB3'],
    ['#FF416C','#FF4B2B'],
    ['#36D1DC','#5B86E5'],
    ['#FF5F6D','#FFC371'],
    ['#1FA2FF','#12D8FA'],
    ['#00B4DB','#0083B0'],
  ];
  reqPairs.forEach((p, i) => {
    const [a,b] = p;
    const css = `background: linear-gradient(135deg, ${a}, ${b});`;
    const tw = `bg-[linear-gradient(135deg,${a},${b})]`;
    list.push(pattern(`req-grad-${i}`, `${a} → ${b}`, 'Gradients', css, tw, 'Requested gradient'));
  });
  const morePairs = [
    ['#6A82FB','#FC5C7D'],
    ['#FFAFBD','#FFC3A0'],
    ['#F5AF19','#F12711'],
    ['#00C9FF','#92FE9D'],
    ['#F09819','#EDDE5D'],
    ['#00F260','#0575E6'],
    ['#43C6AC','#191654'],
    ['#2BC0E4','#EAECC6'],
    ['#00F0FF','#00FFAB'],
    ['#FF4E50','#F9D423'],
  ];
  morePairs.forEach((p, i) => {
    const [a,b] = p;
    const css = `background: linear-gradient(135deg, ${a}, ${b});`;
    const tw = `bg-[linear-gradient(135deg,${a},${b})]`;
    list.push(pattern(`req-grad-${100+i}`, `${a} → ${b}`, 'Gradients', css, tw, 'Requested gradient'));
  });
  const finalPairs = [
    ['#FF4E50','#F9D423'],
    ['#2C3E50','#FD746C'],
    ['#8E2DE2','#4A00E0'],
    ['#FC5C7D','#6A82FB'],
    ['#FF9A8B','#FF6A88'],
    ['#D4FC79','#96E6A1'],
    ['#43C6AC','#F8FFAE'],
    ['#FF758C','#FF7EB3'],
    ['#12C2E9','#C471ED'],
    ['#F7971E','#FFD200'],
    ['#FFAFBD','#FFC3A0'],
    ['#FFB347','#FFCC33'],
    ['#FF5F6D','#FFC371'],
  ];
  finalPairs.forEach((p, i) => {
    const [a,b] = p;
    const css = `background: linear-gradient(135deg, ${a}, ${b});`;
    const tw = `bg-[linear-gradient(135deg,${a},${b})]`;
    list.push(pattern(`req-grad-${200+i}`, `${a} → ${b}`, 'Gradients', css, tw, 'Requested gradient'));
  });
  const namedPairs = [
    { a: '#FCCB90', b: '#D57EEB', name: 'Frosty Pink' },
    { a: '#FF9A9E', b: '#FAD0C4', name: 'Peachy Glow' },
    { a: '#A18CD1', b: '#FBC2EB', name: 'Purple Mist' },
    { a: '#F6D365', b: '#FDA085', name: 'Sunset Glow' },
    { a: '#96E6A1', b: '#D4FC79', name: 'Minty Fresh' },
    { a: '#84FAB0', b: '#8FD3F4', name: 'Aqua Breeze' },
    { a: '#FECFEF', b: '#E0C3FC', name: 'Lavender Sky' },
    { a: '#FBC2EB', b: '#A6C1EE', name: 'Pink Horizon' },
    { a: '#FFDEE9', b: '#B5FFFC', name: 'Cotton Candy' },
    { a: '#C9FFBF', b: '#FFAFBD', name: 'Spring Bloom' },
    { a: '#00C9FF', b: '#92FE9D', name: 'Ocean Mist' },
    { a: '#FC466B', b: '#3F5EFB', name: 'Cherry Wave' },
    { a: '#FF416C', b: '#FF4B2B', name: 'Flaming Sunset' },
    { a: '#36D1DC', b: '#5B86E5', name: 'Blue Lagoon' },
    { a: '#FFB75E', b: '#ED8F03', name: 'Golden Hour' },
  ];
  namedPairs.forEach((p, i) => {
    const css = `background: linear-gradient(135deg, ${p.a}, ${p.b});`;
    const tw = `bg-[linear-gradient(135deg,${p.a},${p.b})]`;
    list.push(pattern(`named-grad-${i}`, p.name, 'Gradients', css, tw, p.name));
  });
  return list;
}

function buildPatterns() {
  const items = [
    ...makeColorPatterns(),
    ...makeUserRequestedPatterns(),
    ...makeGlassPatterns(),
    ...makeModernGradientMixes(),
    ...makeGradientPatterns(),
    ...makeGeometricPatterns(),
    ...makeDecorativePatterns(),
    ...makeEffectPatterns(),
  ];
  // Expand by mixing with subtle tints to ensure many distinct items
  const tints = ['#111827', '#0ea5e9', '#22c55e', '#f59e0b', '#f43f5e'];
  const baseLen = items.length;
  let idx = 0;
  while (items.length < 200) {
    const src = items[idx % baseLen];
    const tint = tints[idx % tints.length];
    const hue = (idx * 37) % 360;
    const overlay = `linear-gradient(135deg, hsl(${hue} 80% 60% / 0.18), transparent 60%)`;
    const css = src.cssSnippet.replace(/;\s*$/,'') + `, ${overlay}, radial-gradient(1000px 400px at -10% -10%, ${tint}22, transparent 60%);`;
    const tw = src.tailwindSnippet + ` [background-image:linear-gradient(135deg,hsl(${hue}_80%_60%_/_0.18),transparent_60%),radial-gradient(1000px_400px_at_-10%_-10%,${tint}22,transparent_60%)]`;
    items.push(pattern(src.id + '-t' + idx, src.name + ' + Hue', src.category, css, tw, src.description));
    idx++;
  }
  return items.concat(makeHtmlComponents());
}

const patterns = buildPatterns();

// Tabs
let currentFilter = 'All';

function getCategories() {
  return fixedCategories;
}

function renderTabs() {
  const tabs = document.getElementById('tabs');
  tabs.innerHTML = '';
  const frag = document.createDocumentFragment();
  getCategories().forEach((c, i) => {
    const btn = el('button', {
      className: 'tab-btn' + (i === 0 ? ' active' : ''),
      role: 'tab',
      'aria-selected': i === 0 ? 'true' : 'false',
      onclick: () => setFilter(c, btn),
    }, c);
    frag.append(btn);
  });
  tabs.append(frag);
}

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.tab-btn').forEach(b => {
    const active = b === btn || b.textContent === cat;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  renderCards();
}

function applyPreviewStyles(preview, css) {
  // Reset then apply background-related CSS safely
  preview.style.background = '';
  preview.style.backgroundImage = '';
  preview.style.backgroundSize = '';
  preview.style.backgroundPosition = '';
  preview.style.backgroundRepeat = '';
  preview.style.backdropFilter = '';
  preview.style.webkitBackdropFilter = '';
  preview.style.border = '';
  // Apply by injecting into style attribute limited to background declarations
  css.split(';').forEach(rule => {
    const [prop, val] = rule.split(':');
    if (!prop || !val) return;
    const key = prop.trim();
    const value = val.trim();
    if (key.startsWith('background')) preview.style.setProperty(key, value);
    if (key === 'backdrop-filter') preview.style.setProperty('backdrop-filter', value);
    if (key === 'backdrop-filter') preview.style.setProperty('-webkit-backdrop-filter', value);
    if (key === 'border') preview.style.setProperty('border', value);
  });
}

// Render cards
function renderCards() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  const frag = document.createDocumentFragment();
  let filtered = currentFilter === 'All' ? patterns : currentFilter === 'Favorites' ? patterns.filter(p => favorites.has(p.id)) : patterns.filter(p => p.category === currentFilter);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => (p.name + ' ' + (p.description || '') + ' ' + p.category).toLowerCase().includes(q));
  }
  filtered.forEach((p, idx) => {
    const preview = el('div', { className: 'preview' });
    if (p.type === 'html') {
      preview.innerHTML = p.htmlSnippet;
    } else {
      applyPreviewStyles(preview, p.cssSnippet);
    }
    const fav = el('button', { className: 'fav-btn', 'aria-pressed': favorites.has(p.id) ? 'true' : 'false', title: 'Toggle favorite', onclick: () => toggleFav(p.id) }, '★');
    const card = el('article', { className: 'card', style: `animation-delay:${idx * 16}ms` },
      el('div', { className: 'card-head' },
        el('h3', { className: 'card-title' }, p.name),
        el('div', {},
          el('span', { className: 'badge', style: 'margin-right:.35rem' }, p.category),
          fav,
        ),
      ),
      el('p', { className: 'card-desc' }, p.description || ''),
      preview,
      el('div', { className: 'card-actions' },
        p.type === 'html'
          ? el('button', { className: 'btn primary', onclick: () => copyText(p.htmlSnippet) }, 'Copy HTML')
          : el('button', { className: 'btn primary', onclick: () => copyText(p.cssSnippet) }, 'Copy CSS'),
        p.type === 'html'
          ? el('button', { className: 'btn', onclick: () => copyText(p.tailwindSnippet || '') }, 'Copy Tailwind')
          : el('button', { className: 'btn', onclick: () => copyText(p.tailwindSnippet) }, 'Copy Tailwind'),
      ),
    );
    frag.append(card);
  });
  grid.append(frag);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied!');
  } catch (e) {
    const ta = el('textarea', { value: text, style: 'position:fixed;left:-9999px;top:0' });
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast('Copied!'); }
    catch { showToast('Copy failed'); }
    finally { ta.remove(); }
  }
}

// Theme toggle
(function bindThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('pref-theme', next);
  });
})();

// Favorites toggle
function toggleFav(id) {
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  saveFavorites();
  // If on favorites tab, re-render fully; otherwise just update button state
  if (currentFilter === 'Favorites') renderCards(); else {
    const selector = `.fav-btn`;
    document.querySelectorAll(selector).forEach(btn => {
      // no-op: individual update next render
    });
    renderCards();
  }
}

// Search binding (debounced)
(function bindSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  const onChange = debounce(() => { searchQuery = input.value.trim(); renderCards(); }, 250);
  input.addEventListener('input', onChange);
})();

// Masonry toggle + auto-enable on narrow screens
(function bindMasonry() {
  const grid = document.getElementById('grid');
  const btn = document.getElementById('masonryToggle');
  if (!grid || !btn) return;
  const mq = window.matchMedia('(max-width: 900px)');
  let manualOverride = false;
  function apply(state) {
    grid.classList.toggle('masonry', state);
    btn.setAttribute('aria-pressed', state ? 'true' : 'false');
  }
  function syncToViewport() {
    if (manualOverride) return;
    apply(mq.matches);
  }
  mq.addEventListener ? mq.addEventListener('change', syncToViewport) : mq.addListener(syncToViewport);
  btn.addEventListener('click', () => { manualOverride = true; apply(!(grid.classList.contains('masonry'))); });
  // initial
  syncToViewport();
})();

// Init
renderTabs();
renderCards();

// ---- HTML Components Library ----
function htmlComp(id, name, html, tw, description) {
  return { id, name, category: 'HTML', type: 'html', htmlSnippet: html.trim(), tailwindSnippet: (tw||'').trim(), description };
}

function makeHtmlComponents() {
  const comps = [];
  comps.push(htmlComp('h-typography', 'Headings & Paragraph', `
    <div class="col gap-2">
      <h1 class="m-0">Heading H1</h1>
      <h2 class="m-0">Heading H2</h2>
      <p class="m-0 muted">This is a paragraph with muted text color.</p>
    </div>
  `, `space-y-2 [&_h1]:m-0 [&_h2]:m-0 text-slate-400`, 'Semantic text elements'));

  comps.push(htmlComp('h-button', 'Button', `<button class="btn-ui bg-gradient-indigo-cyan">Primary</button>`, `px-4 py-2 rounded-xl font-bold text-white bg-gradient-to-tr from-indigo-500 to-cyan-400`, 'Primary button'));

  // Submit and Add More buttons + variants
  comps.push(htmlComp('btn-submit', 'Submit Button', `<button class="btn-ui bg-emerald-500">Submit</button>`, `px-4 py-2 rounded-xl font-bold text-white bg-emerald-500`, 'Submit action'));
  comps.push(htmlComp('btn-add-more', 'Add More Button', `<button class="btn-ui bg-blue-500">Add More</button>`, `px-4 py-2 rounded-xl font-bold text-white bg-blue-500`, 'Add more action'));
  comps.push(htmlComp('btn-outline', 'Outline Button', `<button class="btn" style="background:transparent">Outline</button>`, `px-4 py-2 rounded-xl font-bold border`, 'Outline style'));
  comps.push(htmlComp('btn-ghost', 'Ghost Button', `<button class="btn ghost">Ghost</button>`, `px-4 py-2 rounded-xl font-bold`, 'Minimal ghost button'));

  comps.push(htmlComp('h-input', 'Input', `<input class="input-ui" placeholder="Your name" />`, `w-full px-3 py-2 rounded-lg border border-slate-200 bg-white/5`, 'Text input'));

  comps.push(htmlComp('h-select', 'Select', `<select class="input-ui"><option>Option A</option><option>Option B</option></select>`, `w-full px-3 py-2 rounded-lg border`, 'Select dropdown'));

  comps.push(htmlComp('h-checkbox', 'Checkbox', `<label class="row gap-2"><input type="checkbox"/> <span>Subscribe</span></label>`, `inline-flex items-center gap-2`, 'Checkbox control'));

  comps.push(htmlComp('h-radio', 'Radio', `<div class="col gap-2"><label class="row gap-2"><input type="radio" name="r"/> <span>One</span></label><label class="row gap-2"><input type="radio" name="r"/> <span>Two</span></label></div>`, `space-y-2`, 'Radio group'));

  comps.push(htmlComp('h-textarea', 'Textarea', `<textarea class="input-ui" rows="3" placeholder="Message..."></textarea>`, `w-full px-3 py-2 rounded-lg border`, 'Textarea'));

  comps.push(htmlComp('h-form', 'Form', `<form class="col gap-3"><input class="input-ui" placeholder="Email"/><button class="btn-ui bg-blue-500 text">Submit</button></form>`, `space-y-3`, 'Simple form'));

  comps.push(htmlComp('h-table', 'Table', `<div class="card-ui"><table style="width:100%;border-collapse:collapse"><thead><tr><th align="left">Name</th><th align="left">Role</th></tr></thead><tbody><tr><td>Vishal</td><td>Creator</td></tr><tr><td>Ada</td><td>Engineer</td></tr></tbody></table></div>`, `w-full`, 'Basic table'));

  comps.push(htmlComp('h-list', 'Lists', `<div class="grid-2"><ul><li>Alpha</li><li>Beta</li><li>Gamma</li></ul><ol><li>One</li><li>Two</li><li>Three</li></ol></div>`, `grid grid-cols-2 gap-4`, 'UL and OL'));

  comps.push(htmlComp('h-card', 'Card', `<div class="card-ui"><div class="fw-600 mb-2">Card title</div><div class="muted fs-sm">Card content</div></div>`, `rounded-xl border p-4`, 'Simple card'));

  comps.push(htmlComp('h-nav', 'Navbar', `<nav class="nav-ui"><a class="fw-600">Home</a><a class="muted">Docs</a><a class="muted">About</a></nav>`, `flex items-center gap-3`, 'Simple nav'));

  comps.push(htmlComp('h-badge', 'Badge', `<span class="chip-ui bg-emerald-500">New</span>`, `inline-flex items-center px-2 py-1 rounded-full`, 'Status badge'));

  comps.push(htmlComp('h-alert', 'Alert', `<div class="card-ui bg-amber-50"><strong class="fw-600">Warning:</strong> <span class="muted">Check your inputs.</span></div>`, `rounded-xl border p-4`, 'Warning alert'));

  comps.push(htmlComp('h-breadcrumb', 'Breadcrumb', `<nav class="row gap-2 fs-sm"><a>Home</a><span>/</span><a>Patterns</a><span>/</span><span class="muted">Current</span></nav>`, `flex items-center gap-2 text-sm`, 'Breadcrumbs'));

  comps.push(htmlComp('h-pagination', 'Pagination', `<div class="row gap-2"><button class="btn">Prev</button><button class="btn primary">1</button><button class="btn">2</button><button class="btn">Next</button></div>`, `flex gap-2`, 'Pagination'));

  comps.push(htmlComp('h-progress', 'Progress', `<div class="bordered rounded" style="height:10px;overflow:hidden"><div style="width:60%;height:100%;background:linear-gradient(90deg,#22d3ee,#6366f1)"></div></div>`, `w-full h-2 rounded bg-slate-200`, 'Progress bar'));

  comps.push(htmlComp('h-tabs', 'Tabs', `<div class="row gap-2"><button class="tab-btn active">Tab A</button><button class="tab-btn">Tab B</button><button class="tab-btn">Tab C</button></div>`, `flex gap-2`, 'Static tabs'));

  comps.push(htmlComp('h-modal', 'Modal (static)', `<div class="card-ui" style="max-width:360px"><div class="fw-600 mb-2">Modal title</div><p class="muted fs-sm m-0">Modal content preview.</p><div class="row gap-2" style="margin-top:.75rem"><button class="btn primary">Confirm</button><button class="btn">Cancel</button></div></div>`, `max-w-sm`, 'Modal preview'));

  comps.push(htmlComp('h-navbar-advanced', 'Navbar (Advanced)', `
    <header class="row" style="justify-content:space-between;gap:.75rem">
      <div class="row gap-2"><span class="logo">◆</span><strong>Your Pattern</strong></div>
      <nav class="row gap-2"><a>Home</a><a>Library</a><a>Docs</a></nav>
      <div class="row gap-2"><input class="input-ui" placeholder="Search" style="width:160px"/><button class="btn">Filter</button></div>
    </header>
  `, `flex items-center justify-between gap-2`, 'Top nav with logo, menu, filters'));

  comps.push(htmlComp('h-hero', 'Hero Section', `
    <section class="card-ui" style="text-align:center">
      <h2 class="m-0">Discover Beautiful Backgrounds</h2>
      <p class="muted">Copy-ready CSS, HTML, and Tailwind snippets.</p>
      <div class="row gap-2" style="justify-content:center"><button class="btn primary">Get Started</button><button class="btn">Browse</button></div>
    </section>
  `, `text-center space-y-2`, 'Highlight featured content'));

  comps.push(htmlComp('h-sidebar', 'Sidebar / Drawer', `
    <aside class="card-ui" style="width:220px">
      <div class="fw-600 mb-2">Navigation</div>
      <ul class="m-0" style="list-style:none;padding:0">
        <li><a>Overview</a></li>
        <li><a>Components</a></li>
        <li><a>Patterns</a></li>
      </ul>
    </aside>
  `, `w-56`, 'Collapsible side menu'));

  comps.push(htmlComp('h-tabs-ul', 'Tabs (UL/LI)', `
    <ul class="row gap-2" style="list-style:none;padding:0;margin:0">
      <li><button class="tab-btn active">Overview</button></li>
      <li><button class="tab-btn">Components</button></li>
      <li><button class="tab-btn">Patterns</button></li>
    </ul>
  `, `flex gap-2`, 'List-based tabs'));

  comps.push(htmlComp('h-stepper', 'Stepper', `
    <ol class="row gap-3" style="list-style:none;padding:0;margin:0;align-items:center">
      <li class="row gap-2"><span class="avatar-ui" style="width:28px;height:28px;background:#22d3ee;color:#0b0c0f">1</span><span>Details</span></li>
      <span class="muted">—</span>
      <li class="row gap-2"><span class="avatar-ui" style="width:28px;height:28px;background:#94a3b8">2</span><span>Review</span></li>
      <span class="muted">—</span>
      <li class="row gap-2"><span class="avatar-ui" style="width:28px;height:28px;background:#94a3b8">3</span><span>Confirm</span></li>
    </ol>
  `, `flex items-center gap-3`, 'Multi-step indicator'));

  comps.push(htmlComp('h-fab', 'Floating Action Button (FAB)', `
    <div style="position:relative;height:120px">
      <button class="btn-ui bg-emerald-500" style="position:absolute;right:8px;bottom:8px">＋</button>
    </div>
  `, `relative`, 'Sticky action button'));

  comps.push(htmlComp('h-card-basic', 'Card', `<div class="card-ui"><div class="fw-600 mb-2">Card title</div><div class="muted fs-sm">Card content</div></div>`, `rounded-xl border p-4`, 'Content card'));

  comps.push(htmlComp('h-grid-gallery', 'Grid Gallery', `
    <div class="grid-2">
      <div class="card-ui center" style="height:80px">A</div>
      <div class="card-ui center" style="height:80px">B</div>
      <div class="card-ui center" style="height:80px">C</div>
      <div class="card-ui center" style="height:80px">D</div>
    </div>
  `, `grid grid-cols-2 gap-4`, 'Gallery layout'));

  comps.push(htmlComp('h-accordion', 'Accordion', `
    <details class="card-ui"><summary class="fw-600">Section A</summary><div class="muted fs-sm">Hidden content</div></details>
  `, ``, 'Expandable content'));

  comps.push(htmlComp('h-tabs-panel', 'Tabs Panel', `
    <div>
      <div class="row gap-2"><button class="tab-btn active">Tab 1</button><button class="tab-btn">Tab 2</button></div>
      <div class="card-ui" style="margin-top:.5rem">Content for Tab 1</div>
    </div>
  `, `space-y-2`, 'Content tabs'));

  comps.push(htmlComp('h-carousel', 'Carousel / Slider', `
    <div style="display:flex;gap:.5rem;overflow-x:auto;padding-bottom:.25rem">
      <div class="card-ui" style="min-width:120px;height:70px">1</div>
      <div class="card-ui" style="min-width:120px;height:70px">2</div>
      <div class="card-ui" style="min-width:120px;height:70px">3</div>
    </div>
  `, `flex gap-2 overflow-x-auto`, 'Scrollable slider'));

  comps.push(htmlComp('h-timeline', 'Timeline', `
    <ul style="list-style:none;margin:0;padding-left:1rem;border-left:2px solid var(--border)">
      <li><div class="fw-600">Step 1</div><div class="muted fs-sm">Started</div></li>
      <li><div class="fw-600">Step 2</div><div class="muted fs-sm">In progress</div></li>
      <li><div class="fw-600">Step 3</div><div class="muted fs-sm">Done</div></li>
    </ul>
  `, ``, 'Chronological steps'));

  comps.push(htmlComp('h-icon-button', 'Icon Button', `<button class="btn" title="Like">❤️</button>`, ``, 'Icon-only button'));

  comps.push(htmlComp('h-toggle-switch', 'Toggle Switch', `
    <label class="row gap-2"><input type="checkbox"/> <span>Enable feature</span></label>
  `, `inline-flex items-center gap-2`, 'On/Off switch'));

  comps.push(htmlComp('h-slider', 'Slider', `<input type="range" min="0" max="100" value="50" style="width:100%"/>`, `w-full`, 'Range input'));

  comps.push(htmlComp('h-tooltip', 'Tooltip', `<button class="btn" title="Helpful hint">Hover me</button>`, ``, 'Hover hint'));

  comps.push(htmlComp('h-spinner', 'Spinner / Loader', `
    <svg width="40" height="40" viewBox="0 0 50 50" role="img" aria-label="Loading">
      <circle cx="25" cy="25" r="20" stroke="#94a3b8" stroke-width="6" fill="none" opacity=".25"/>
      <path d="M25 5 a20 20 0 0 1 0 40" stroke="#22d3ee" stroke-width="6" fill="none">
        <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s" repeatCount="indefinite"/>
      </path>
    </svg>
  `, ``, 'Animated SVG spinner'));

  comps.push(htmlComp('h-skeleton', 'Skeleton Loader', `
    <div class="card-ui">
      <div style="height:16px;background:#1f2937;border-radius:8px;width:60%;margin-bottom:8px"></div>
      <div style="height:12px;background:#1f2937;border-radius:8px;width:90%;margin-bottom:6px"></div>
      <div style="height:12px;background:#1f2937;border-radius:8px;width:80%"></div>
    </div>
  `, ``, 'Content placeholders'));

  comps.push(htmlComp('h-quote', 'Quote Block', `<blockquote class="card-ui">“Simplicity is the soul of efficiency.”</blockquote>`, ``, 'Blockquote'));

  comps.push(htmlComp('h-code', 'Code Block', `<pre class="card-ui"><code>background: linear-gradient(135deg, #6366f1, #22d3ee);</code></pre>`, ``, 'Code snippet'));

  comps.push(htmlComp('h-avatar', 'Avatar', `<div class="avatar-ui bg-gradient-indigo-cyan">VS</div>`, ``, 'User avatar'));

  comps.push(htmlComp('h-glass-card', 'Glassmorphic Card', `
    <div class="card-ui" style="background:rgba(255,255,255,.06);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)">
      <div class="fw-600 mb-2">Glass Card</div>
      <div class="muted fs-sm">Frosted glass effect</div>
    </div>
  `, ``, 'Glass effect container'));

  comps.push(htmlComp('h-noise-layer', 'Noise / Texture Layer', `
    <div class="card-ui" style="background:
      radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,.06) 99%, transparent 100%) 0 0/8px 8px,
      radial-gradient(1px 1px at 70% 80%, rgba(255,255,255,.06) 99%, transparent 100%) 0 0/10px 10px; height:100px"></div>
  `, ``, 'Subtle texture overlay'));

  return comps;
}
