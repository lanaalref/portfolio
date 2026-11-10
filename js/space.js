// A quiet network of drifting nodes and faint numbers behind the page.
// Nodes link when close; the cursor acts as an orange node that pulls nearby links to it.
(function () {
  var canvas = document.getElementById("space");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var w = 0, h = 0, dpr = 1, nodes = [], labels = [];
  var pointer = { x: -9999, y: -9999, on: false };
  var colors = { text: "#fff", accent: "#ff6a1a" };
  var LINK = 130, POINTER_LINK = 170;

  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    colors.text = cs.getPropertyValue("--text").trim() || colors.text;
    colors.accent = cs.getPropertyValue("--accent").trim() || colors.accent;
  }
  function rgba(hex, a) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
    if (!m) return "rgba(255,255,255," + a + ")";
    return "rgba(" + parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) + "," + a + ")";
  }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function fakeNumber() {
    var r = Math.random();
    if (r < 0.3) return String(Math.floor(rand(0, 100)));
    if (r < 0.6) return rand(0, 1).toFixed(2);
    if (r < 0.8) return (Math.random() < 0.5 ? "0" : "1") + (Math.random() < 0.5 ? "0" : "1") + (Math.random() < 0.5 ? "0" : "1") + (Math.random() < 0.5 ? "0" : "1");
    return Math.floor(rand(100, 999)).toString();
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.max(28, Math.min(90, Math.round((w * h) / 16000)));
    nodes = [];
    for (var i = 0; i < count; i++) {
      nodes.push({ x: rand(0, w), y: rand(0, h), vx: rand(-0.18, 0.18), vy: rand(-0.18, 0.18), r: rand(0.7, 1.7), hot: Math.random() < 0.12 });
    }
    labels = [];
    var lc = Math.round(count / 6);
    for (var j = 0; j < lc; j++) {
      labels.push({ x: rand(0, w), y: rand(0, h), vy: rand(-0.12, -0.03), t: fakeNumber() });
    }
    if (reduce) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    var i, j, a, b, dx, dy, d;

    ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillStyle = rgba(colors.text, 0.16);
    for (i = 0; i < labels.length; i++) ctx.fillText(labels[i].t, labels[i].x, labels[i].y);

    ctx.lineWidth = 1;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      for (j = i + 1; j < nodes.length; j++) {
        b = nodes[j];
        dx = a.x - b.x; dy = a.y - b.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK) {
          ctx.strokeStyle = rgba(colors.text, 0.13 * (1 - d / LINK));
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (pointer.on) {
        dx = a.x - pointer.x; dy = a.y - pointer.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < POINTER_LINK) {
          ctx.strokeStyle = rgba(colors.accent, 0.55 * (1 - d / POINTER_LINK));
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
      }
    }
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      ctx.fillStyle = a.hot ? rgba(colors.accent, 0.9) : rgba(colors.text, 0.5);
      ctx.beginPath(); ctx.arc(a.x, a.y, a.hot ? a.r + 0.6 : a.r, 0, 6.2832); ctx.fill();
    }
    if (pointer.on) {
      ctx.fillStyle = rgba(colors.accent, 0.95);
      ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 2.4, 0, 6.2832); ctx.fill();
    }
  }

  function step() {
    var i, n, l, dx, dy, d, pull;
    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];
      if (pointer.on) {
        dx = pointer.x - n.x; dy = pointer.y - n.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < POINTER_LINK && d > 1) { pull = 0.012 * (1 - d / POINTER_LINK); n.vx += (dx / d) * pull; n.vy += (dy / d) * pull; }
      }
      n.vx *= 0.995; n.vy *= 0.995;
      var sp = Math.abs(n.vx) + Math.abs(n.vy);
      if (sp < 0.06) { n.vx += rand(-0.01, 0.01); n.vy += rand(-0.01, 0.01); }
      n.x += n.vx; n.y += n.vy;
      if (n.x < -10) n.x = w + 10; else if (n.x > w + 10) n.x = -10;
      if (n.y < -10) n.y = h + 10; else if (n.y > h + 10) n.y = -10;
    }
    for (i = 0; i < labels.length; i++) {
      l = labels[i]; l.y += l.vy;
      if (l.y < -12) { l.y = h + 12; l.x = rand(0, w); l.t = fakeNumber(); }
    }
  }

  var running = false;
  function loop() {
    if (!running) return;
    step(); draw();
    requestAnimationFrame(loop);
  }
  function start() { if (reduce || running) return; running = true; requestAnimationFrame(loop); }
  function stop() { running = false; }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) { pointer.x = e.clientX; pointer.y = e.clientY; pointer.on = true; });
  window.addEventListener("pointerleave", function () { pointer.on = false; });
  document.addEventListener("pointerleave", function () { pointer.on = false; });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  new MutationObserver(function () { readColors(); if (reduce) draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  readColors();
  resize();
  start();
})();
