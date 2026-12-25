// soli-sfu site: syntax colour and copy buttons on code blocks, and the floor
// plan on the home page. The plan shows the one idea that matters: a speaker
// uploads once to the SFU, which forwards only to the people in that
// speaker's circle.
//
// Soli's instant navigation swaps <body> without reloading, and runs this
// external script once per tab. Everything is therefore set up by init(),
// called on the first load and again on every `soli:load`; each step skips
// what it already handled.

(function () {
  // ------------------------------------------------------------ syntax colour
  // A small tokenizer per language: enough for the samples on this site, no
  // dependency. Each rule is [class, regex]; rules are tried in order at each
  // position, and the earliest match wins. Rule regexes must not capture.
  var STR = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/;
  var NUM = /\b\d[\d_]*(?:\.\d+)?\b/;
  var CALL = /\b[A-Za-z_$][\w$]*(?=\()/;
  var TYPE = /\b[A-Z][\w$]*\b/;
  var LANGS = {
    js: [
      ['com', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
      ['str', /`(?:\\.|[^`\\])*`/], ['str', STR],
      ['kw', /\b(?:const|let|var|await|async|new|for|if|else|return|function|of|in|typeof)\b/],
      ['lit', /\b(?:true|false|null|undefined)\b/],
      ['num', NUM], ['fn', CALL], ['type', TYPE],
      ['op', /=>|===|!==/]
    ],
    rust: [
      ['com', /\/\/[^\n]*/], ['str', /"(?:\\.|[^"\\])*"/],
      ['kw', /\b(?:fn|match|let|mut|pub|use|impl|struct|enum|mod|if|else|for|while|loop|return|as|ref|move|where|type|const|static|self|Self)\b/],
      ['lit', /\b(?:true|false)\b/],
      ['fn', /\b[a-z_]\w*!/], ['num', NUM], ['fn', CALL], ['type', TYPE],
      ['op', /=>|->/]
    ],
    soli: [
      ['com', /#[^\n]*/], ['str', STR],
      ['var', /@\w+/],
      ['kw', /\b(?:def|end|class|static|return|if|unless|else|elsif|do|while|for|in|self)\b/],
      ['lit', /\b(?:nil|true|false)\b/],
      ['num', NUM], ['fn', CALL], ['type', TYPE],
      ['op', /\?\?/]
    ],
    shell: [
      ['com', /(?<=^|\s)#[^\n]*/], ['str', STR],
      ['var', /(?<=^|\s)[A-Z_][A-Z0-9_]*(?==)|\$\{[^}\n]*\}|\$\w+/],
      ['flag', /(?<=\s)--?[A-Za-z][\w-]*/],
      ['fn', /(?<=^|\|\s|&&\s|\bsudo\s|\.\.\.\s)[a-z][\w.\/-]*/],
      ['op', /\||&&|\\$/]
    ],
    http: [
      ['kw', /^(?:GET|POST|PATCH|DELETE|PUT)\b/],
      ['type', /(?<=^(?:GET|POST|PATCH|DELETE|PUT) )\S+/],
      ['fn', /^\d{3}(?: [A-Za-z][A-Za-z ]*)?$/],
      ['key', /^[A-Za-z][\w-]*(?=: )/],
      ['com', /\/\/[^\n]*/],
      ['key', /"(?:\\.|[^"\\\n])*"(?=\s*:)/], ['str', STR],
      ['lit', /\b(?:true|false|null)\b/], ['num', NUM]
    ],
    ini: [
      ['com', /^#[^\n]*/], ['type', /^\[[^\]\n]+\]/],
      ['key', /^[\w.-]+(?=\s*=)/], ['str', STR], ['num', NUM]
    ],
    proxyconf: [
      ['com', /#[^\n]*/], ['op', /->/], ['str', /\b(?:https?|wss?):\/\/\S+/],
      ['key', /^\S+(?= ->)/]
    ]
  };

  function esc(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function highlight(text, rules) {
    var re = new RegExp(rules.map(function (r) { return '(' + r[1].source + ')'; }).join('|'), 'gm');
    var out = '', last = 0, m;
    while ((m = re.exec(text))) {
      if (m[0] === '') { re.lastIndex++; continue; }
      var i = 1;
      while (m[i] === undefined) i++;
      out += esc(text.slice(last, m.index)) + '<span class="t-' + rules[i - 1][0] + '">' + esc(m[0]) + '</span>';
      last = re.lastIndex;
    }
    return out + esc(text.slice(last));
  }

  // ------------------------------------------------------------ copy buttons
  function addCopy(host, getText) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(getText()).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1400);
      }, function () {
        btn.textContent = 'Select and copy';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      });
    });
    host.appendChild(btn);
  }

  function initCode() {
    document.querySelectorAll('.code:not([data-ready])').forEach(function (block) {
      block.dataset.ready = '';
      var rules = LANGS[block.dataset.lang];
      var code = block.querySelector('code');
      if (rules && code) code.innerHTML = highlight(code.textContent, rules);
      var pre = block.querySelector('pre');
      addCopy(block, function () { return pre.innerText.replace(/\n+$/, ''); });
    });
    document.querySelectorAll('.oneliner:not([data-ready])').forEach(function (line) {
      line.dataset.ready = '';
      var code = line.querySelector('code');
      addCopy(line, function () { return code.textContent; });
    });
  }

  // ------------------------------------------------------------ floor plan
  var NS = 'http://www.w3.org/2000/svg';
  var HUB = { x: 1090, y: 230, port: { x: 1010, y: 230 } };
  var stopPlan = null;   // stops the plan currently animating, if any

  function initPlan() {
    var svg = document.getElementById('floorplan');
    if (svg && svg.hasAttribute('data-ready')) return;   // already running here
    if (stopPlan) { stopPlan(); stopPlan = null; }       // a swap took it away
    if (!svg) return;
    svg.setAttribute('data-ready', '');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function el(name, attrs, parent) {
      var n = document.createElementNS(NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      (parent || svg).appendChild(n);
      return n;
    }
    function cssVar(name) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    // drafting grid
    var grid = el('g', {});
    for (var gx = 40; gx < 1200; gx += 40) el('line', { x1: gx, y1: 0, x2: gx, y2: 460, class: 'svg-grid' }, grid);
    for (var gy = 40; gy < 460; gy += 40) el('line', { x1: 0, y1: gy, x2: 1200, y2: gy, class: 'svg-grid' }, grid);

    // walls, with door gaps
    var walls = [
      'M20 20 H960 V440 H20 Z',
      'M340 20 V180 M340 250 V440',
      'M700 20 V120 M700 180 V440',
      'M700 250 H800 M860 250 H960'
    ];
    walls.forEach(function (d) { el('path', { d: d, class: 'svg-wall' }); });
    [['Kitchen', 40, 46], ['Open space', 360, 46], ['Meeting room', 720, 46], ['Phone booth', 720, 276]]
      .forEach(function (r) { el('text', { x: r[1], y: r[2], class: 'svg-room' }).textContent = r[0]; });

    var linkLayer = el('g', {});
    var circleLayer = el('g', {});
    var personLayer = el('g', {});
    var packetLayer = el('g', {});

    // the SFU, off the floor: it is a server, not a room
    el('rect', { x: 1010, y: 175, width: 160, height: 110, rx: 10, class: 'svg-hub' });
    el('text', { x: 1090, y: 222, 'text-anchor': 'middle', class: 'svg-hubtext' }).textContent = 'soli-sfu';
    el('text', { x: 1090, y: 246, 'text-anchor': 'middle', class: 'svg-hubsub' }).textContent = 'udp :3478';
    el('text', { x: 1090, y: 266, 'text-anchor': 'middle', class: 'svg-hubsub' }).textContent = 'one port, all peers';

    var groups = [
      { color: '--g1', members: [] },
      { color: '--g2', members: [] },
      { color: '--g3', members: [] }
    ];
    var people = [
      { name: 'Ana', x: 140, y: 200, g: 0 },
      { name: 'Theo', x: 230, y: 215, g: 0 },
      { name: 'Mia', x: 180, y: 300, g: 0 },
      { name: 'Sam', x: 470, y: 160, g: 1 },
      { name: 'Lou', x: 575, y: 165, g: 1 },
      { name: 'Ines', x: 455, y: 260, g: 1 },
      { name: 'Karim', x: 585, y: 265, g: 1 },
      { name: 'Jo', x: 790, y: 140, g: 2 },
      { name: 'Elif', x: 880, y: 160, g: 2 },
      // Noor walks between the open space and the meeting room
      { name: 'Noor', x: 520, y: 380, g: -1, walker: true }
    ];
    var walker = people[people.length - 1];
    var HOME = { x: 520, y: 380 };
    var JOIN = { x: 845, y: 210 };
    var route = [HOME, { x: 650, y: 330 }, { x: 650, y: 150 }, { x: 760, y: 150 }, JOIN];

    people.forEach(function (p) {
      p.link = el('line', { class: 'svg-link' }, linkLayer);
      p.dot = el('circle', { r: 11, class: 'svg-person' }, personLayer);
      p.ring = el('circle', { r: 11, fill: 'none', 'stroke-width': 2, opacity: 0 }, personLayer);
      p.label = el('text', { 'text-anchor': 'middle', class: 'svg-name' }, personLayer);
      p.label.textContent = p.name;
    });
    groups.forEach(function (g) { g.circle = el('circle', { class: 'svg-circle' }, circleLayer); });
    var note = el('text', { class: 'svg-note', opacity: 0 }, packetLayer);
    note.textContent = 'peers updated';

    function members(gi) { return people.filter(function (p) { return p.g === gi; }); }

    function layout() {
      people.forEach(function (p) {
        var color = p.g >= 0 ? cssVar(groups[p.g].color) : cssVar('--ink-3');
        p.dot.setAttribute('cx', p.x); p.dot.setAttribute('cy', p.y);
        p.dot.setAttribute('fill', color);
        p.ring.setAttribute('cx', p.x); p.ring.setAttribute('cy', p.y);
        p.ring.setAttribute('stroke', color);
        p.label.setAttribute('x', p.x); p.label.setAttribute('y', p.y + 28);
        p.link.setAttribute('x1', p.x); p.link.setAttribute('y1', p.y);
        p.link.setAttribute('x2', HUB.port.x); p.link.setAttribute('y2', HUB.port.y);
      });
      groups.forEach(function (g, gi) {
        var m = members(gi);
        var cx = 0, cy = 0;
        m.forEach(function (p) { cx += p.x; cy += p.y; });
        cx /= m.length; cy /= m.length;
        var r = 0;
        m.forEach(function (p) { r = Math.max(r, Math.hypot(p.x - cx, p.y - cy)); });
        var color = cssVar(g.color);
        g.circle.setAttribute('cx', cx); g.circle.setAttribute('cy', cy);
        g.circle.setAttribute('r', r + 40);
        g.circle.setAttribute('fill', color);
        g.circle.setAttribute('stroke', color);
      });
    }

    // reduced motion: the joined state, drawn once, no traffic
    if (reduce) {
      walker.x = JOIN.x; walker.y = JOIN.y; walker.g = 2;
      layout();
      return;
    }
    layout();

    // ---- motion
    var packets = [];
    var walk = { leg: 0, dir: 1, t: 0, pause: 2200 };
    var lastSpeak = 0;
    var noteUntil = 0;

    function sendPacket(from, to, color, onArrive, now) {
      var dot = el('circle', { r: 4.5, fill: color }, packetLayer);
      packets.push({ dot: dot, from: from, to: to, start: now, dur: 650, onArrive: onArrive });
    }

    function speak(now) {
      var choices = groups.map(function (_, gi) { return gi; });
      var gi = choices[Math.floor(Math.random() * choices.length)];
      var m = members(gi);
      var speaker = m[Math.floor(Math.random() * m.length)];
      var color = cssVar(groups[gi].color);
      speaker.speakAt = now;
      // one upload...
      sendPacket(speaker, HUB.port, color, function (t) {
        // ...forwarded only inside the speaker's circle
        members(gi).forEach(function (p) {
          if (p !== speaker) sendPacket(HUB.port, p, color, null, t);
        });
      }, now);
    }

    function stepWalker(dt, now) {
      if (walk.pause > 0) { walk.pause -= dt; return; }
      var a = route[walk.leg], b = route[walk.leg + walk.dir];
      var len = Math.hypot(b.x - a.x, b.y - a.y);
      walk.t += (dt * 0.11) / len;
      var t = Math.min(walk.t, 1);
      walker.x = a.x + (b.x - a.x) * t;
      walker.y = a.y + (b.y - a.y) * t;
      if (t < 1) return;
      walk.t = 0;
      walk.leg += walk.dir;
      var atEnd = walk.dir === 1 ? walk.leg === route.length - 1 : walk.leg === 0;
      if (!atEnd) return;
      if (walk.dir === 1) {
        walker.g = 2;                     // PATCH peers: Noor joins the circle
        noteUntil = now + 2600;
        note.setAttribute('x', JOIN.x - 40);
        note.setAttribute('y', JOIN.y + 58);
      }
      walk.dir = -walk.dir;
      walk.pause = walk.dir === -1 ? 7000 : 3000;
    }

    function leaveIfDeparting() {
      // as soon as Noor walks off, the circle forgets them
      if (walk.dir === -1 && walk.pause <= 0 && walker.g === 2) walker.g = -1;
    }

    var running = true;
    var last = performance.now();
    var io = null;
    function onVisibility() { setRunning(!document.hidden); }
    function stop() {
      running = false;
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    }
    function frame(now) {
      if (!running) return;
      if (!svg.isConnected) { stop(); return; }           // swapped out mid-flight
      var dt = Math.min(now - last, 64);
      last = now;

      stepWalker(dt, now);
      leaveIfDeparting();
      if (now - lastSpeak > 520) { speak(now); lastSpeak = now; }

      layout();

      people.forEach(function (p) {
        var age = p.speakAt ? now - p.speakAt : 1e9;
        if (age < 700) {
          var k = age / 700;
          p.ring.setAttribute('r', 11 + k * 16);
          p.ring.setAttribute('opacity', 1 - k);
        } else {
          p.ring.setAttribute('opacity', 0);
        }
      });

      for (var i = packets.length - 1; i >= 0; i--) {
        var pk = packets[i];
        var k = (now - pk.start) / pk.dur;
        if (k >= 1) {
          pk.dot.remove();
          packets.splice(i, 1);
          if (pk.onArrive) pk.onArrive(now);
          continue;
        }
        var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        pk.dot.setAttribute('cx', pk.from.x + (pk.to.x - pk.from.x) * e);
        pk.dot.setAttribute('cy', pk.from.y + (pk.to.y - pk.from.y) * e);
      }

      note.setAttribute('opacity', now < noteUntil ? 1 : 0);
      requestAnimationFrame(frame);
    }

    function setRunning(on) {
      if (on === running) return;
      running = on;
      if (on) { last = performance.now(); requestAnimationFrame(frame); }
    }
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        setRunning(entries[0].isIntersecting && !document.hidden);
      });
      io.observe(svg);
    }
    document.addEventListener('visibilitychange', onVisibility);
    requestAnimationFrame(frame);
    stopPlan = stop;
  }

  function init() {
    initCode();
    initPlan();
  }
  init();
  document.addEventListener('soli:load', init);
})();
