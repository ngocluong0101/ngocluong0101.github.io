// Animated neural-network background: drifting neurons, links between close ones,
// and signals that travel along the links and sometimes trigger the next neuron.
(() => {
  const canvas = document.getElementById('bg');
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const scheme = matchMedia('(prefers-color-scheme: dark)');
  const LINK = 150;     // max length of a link, px
  const SPEED = 190;    // signal speed, px per second
  const MAX_SIGNALS = 28;

  let width = 0, height = 0, color = '', nodes = [], signals = [];
  let frame = 0, last = 0, nextSignal = 0;
  const pointer = { x: -1e4, y: -1e4 };

  const rand = (min, max) => min + Math.random() * (max - min);
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function readColor() {
    color = getComputedStyle(document.documentElement).getPropertyValue('--mark').trim();
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const oldWidth = width;
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Mobile browsers resize while scrolling (address bar); keep the network then.
    if (width !== oldWidth) {
      const count = Math.min(110, Math.round((width * height) / 12000));
      nodes = Array.from({ length: count }, () => ({
        x: rand(0, width), y: rand(0, height), vx: rand(-14, 14), vy: rand(-14, 14), r: rand(1.4, 3), glow: 0,
      }));
      signals = [];
    }
    draw();
  }

  function fire(from, except) {
    if (signals.length >= MAX_SIGNALS) return;
    const near = nodes.filter((n) => n !== from && n !== except && dist(n, from) < LINK);
    if (near.length) signals.push({ from, to: near[Math.floor(Math.random() * near.length)], t: 0 });
  }

  function update(dt) {
    nodes.forEach((n) => {
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
      n.glow = Math.max(0, n.glow - dt * 1.6);
    });

    nextSignal -= dt;
    if (nextSignal <= 0 && nodes.length) {
      fire(nodes[Math.floor(Math.random() * nodes.length)]);
      nextSignal = rand(0.1, 0.35);
    }

    const arrived = [];
    signals = signals.filter((s) => {
      s.t += (SPEED * dt) / Math.max(dist(s.from, s.to), 1);
      if (s.t < 1) return true;
      arrived.push(s);
      return false;
    });
    arrived.forEach((s) => {
      s.to.glow = 1;
      if (Math.random() < 0.6) fire(s.to, s.from);
    });
  }

  function line(a, b, alpha) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function dot(x, y, r, alpha) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = 1;

    nodes.forEach((a, i) => {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = dist(a, nodes[j]);
        if (d < LINK) line(a, nodes[j], (1 - d / LINK) * 0.32);
      }
      const reach = dist(a, pointer);
      if (reach < LINK * 1.2) line(a, pointer, (1 - reach / (LINK * 1.2)) * 0.6);
      dot(a.x, a.y, a.r, 0.5);
      if (a.glow) {
        dot(a.x, a.y, a.r + 7 * a.glow, 0.2 * a.glow);
        dot(a.x, a.y, a.r + 1, a.glow);
      }
    });

    signals.forEach((s) => {
      const at = (t) => ({ x: s.from.x + (s.to.x - s.from.x) * t, y: s.from.y + (s.to.y - s.from.y) * t });
      const head = at(s.t);
      ctx.lineWidth = 2;
      line(at(Math.max(0, s.t - 0.35)), head, 0.7);
      ctx.lineWidth = 1;
      dot(head.x, head.y, 2.6, 1);
    });
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    update(Math.min((now - (last || now)) / 1000, 0.05));
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function start() {
    cancelAnimationFrame(frame);
    last = 0;
    if (motion.matches) {
      signals = [];
      draw();
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  const recolor = () => { readColor(); draw(); };
  new MutationObserver(recolor).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  scheme.addEventListener('change', recolor);
  motion.addEventListener('change', start);
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') { pointer.x = e.clientX; pointer.y = e.clientY; }
  });
  document.documentElement.addEventListener('pointerleave', () => { pointer.x = pointer.y = -1e4; });

  readColor();
  resize();
  start();
})();
