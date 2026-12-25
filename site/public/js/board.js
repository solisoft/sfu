// The home page's switchboard and its bandwidth estimate.
//
// The board is a working model of the engine's slot table (src/engine.rs):
// each person has eight fixed receive slots, and moving someone to another
// conversation only rebinds slots. Slots are chosen by the same rule as
// SlotTable::slot_for: free first, and among those the one idle the longest.
//
// Runs on load and on every `soli:load` (instant navigation swaps <body> and
// runs this file once per tab); see CLAUDE.md in this directory.

(function () {
  var SVG = 'http://www.w3.org/2000/svg';
  var SLOTS = 8;
  var LINES = [1, 2, 3];
  var CAST = [
    { name: 'Ana', cord: '#f0402e', line: 1 },
    { name: 'Theo', cord: '#ffc21a', line: 1 },
    { name: 'Mia', cord: '#ffffff', line: 1 },
    { name: 'Sam', cord: '#4c8dff', line: 2 },
    { name: 'Lou', cord: '#ff9ccb', line: 2 },
    { name: 'Ines', cord: '#36c77b', line: 2 }
  ];
  var PLUG_MS = 420;
  var TALK_MS = 2600;

  function node(tag, props, children) {
    var n = document.createElement(tag);
    Object.assign(n, props || {});
    (children || []).forEach(function (c) { n.append(c); });
    return n;
  }
  function shape(tag, cls, parent) {
    var n = document.createElementNS(SVG, tag);
    n.setAttribute('class', cls);
    parent.appendChild(n);
    return n;
  }
  function names(list) {
    return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
  }

  function startBoard(root) {
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var say = document.getElementById('board-say');
    var requests = document.getElementById('board-requests');
    var row = node('div', { className: 'positions' });
    var svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('class', 'cords');
    svg.setAttribute('aria-hidden', 'true');
    var cords = new Map();        // "speaker>listener" -> cord
    var clock = 0;                // stands in for Slot::last_data
    var talking = null, talkTimer = 0, demo = 0, raf = 0;

    var people = CAST.map(function (c, i) {
      var p = { name: c.name, id: c.name.toLowerCase(), line: c.line, session: i + 1, slots: [] };
      var jacks = node('div', { className: 'jacks' });
      jacks.setAttribute('aria-hidden', 'true');
      for (var s = 0; s < SLOTS; s++) {
        p.slots.push({ src: null, last: 0, el: jacks.appendChild(node('i', { className: 'jack' })) });
      }
      p.outlet = node('div', { className: 'outlet' });
      p.button = node('button', { type: 'button', className: 'strip', textContent: c.name });
      p.button.setAttribute('aria-pressed', 'false');
      p.button.setAttribute('aria-label', 'Make ' + c.name + ' talk');
      p.button.addEventListener('click', function () { talk(p); });
      var lines = node('div', { className: 'lines' }, LINES.map(function (n) {
        var input = node('input', { type: 'radio', name: 'line-' + p.id, value: n, checked: n === p.line });
        input.setAttribute('aria-label', 'Conversation ' + n);
        input.addEventListener('change', function () { move(p, n); });
        return node('label', {}, [input, String(n)]);
      }));
      var strip = node('span', { className: 'strip' }, [c.name, node('span', { className: 'hears', textContent: ' hears' })]);
      strip.setAttribute('aria-hidden', 'true');
      p.el = node('fieldset', { className: 'position' }, [
        strip, jacks, node('div', { className: 'drop' }), p.outlet, p.button, lines
      ]);
      p.el.setAttribute('aria-label', c.name);
      p.el.style.setProperty('--cord', c.cord);
      p.cord = c.cord;
      row.appendChild(p.el);
      return p;
    });
    root.replaceChildren(row, svg);

    function peersOf(p) {
      return people.filter(function (q) { return q !== p && q.line === p.line; });
    }

    // ---- the slot table
    function rewire() {
      var delay = 0;
      people.forEach(function (p) {
        var peers = peersOf(p);
        p.slots.forEach(function (slot) {
          if (!slot.src || peers.includes(slot.src)) return;
          unplug(slot.src, p);
          slot.src = null;
          slot.last = ++clock;
        });
        peers.forEach(function (q) {
          if (p.slots.some(function (slot) { return slot.src === q; })) return;
          var free = p.slots.filter(function (slot) { return !slot.src; });
          var slot = free.reduce(function (a, b) { return b.last < a.last ? b : a; });
          slot.src = q;
          plug(q, p, slot, delay);
          delay += 45;
        });
      });
    }

    // ---- cords
    function plug(from, to, slot, delay) {
      var key = from.id + '>' + to.id;
      var old = cords.get(key);
      if (old) old.g.remove();
      var g = shape('g', '', svg);
      g.style.setProperty('--cord', from.cord);
      cords.set(key, {
        from: from, slot: slot, g: g, start: performance.now() + delay, dir: 1, k: calm ? 1 : 0,
        lines: ['casing', 'cloth', 'braid'].map(function (c) { return shape('path', c, g); }),
        sleeve: shape('rect', 'sleeve', g), collar: shape('rect', 'collar', g)
      });
      animate();
    }
    function unplug(from, to) {
      var cord = cords.get(from.id + '>' + to.id);
      if (!cord) return;
      cord.dir = -1;
      cord.start = performance.now();
      cord.k = calm ? 0 : cord.k;
      animate();
    }

    function centre(el, box) {
      var r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
    }
    function draw(cord, box) {
      var a = centre(cord.from.outlet, box), j = centre(cord.slot.el, box);
      var k = 1 - Math.pow(1 - cord.k, 3);
      var x = a.x + (j.x - a.x) * k, y = a.y + (j.y - a.y) * k;
      var h = a.y - y;
      // hangs from the plug under its own weight, then runs along the shelf;
      // the further it has to go, the lower it sags
      var end = y + 24, reach = Math.min(1, Math.abs(j.x - a.x) / (box.width * 0.5));
      var d = 'M' + x + ' ' + end +
        ' C' + x + ' ' + (end + h * (0.7 + 0.3 * reach)) + ' ' + a.x + ' ' + (a.y - h * (0.34 - 0.2 * reach)) + ' ' + a.x + ' ' + a.y;
      cord.lines.forEach(function (p) { p.setAttribute('d', d); });
      cord.g.style.display = cord.k > 0.02 ? '' : 'none';
      [[cord.sleeve, 5.5, 6, 11, 21], [cord.collar, 3, -3, 6, 10]].forEach(function (r) {
        r[0].setAttribute('x', x - r[1]); r[0].setAttribute('y', y + r[2]);
        r[0].setAttribute('width', r[3]); r[0].setAttribute('height', r[4]);
        r[0].setAttribute('rx', 2.5);
      });
    }
    function frame(now) {
      raf = 0;
      if (!root.isConnected) { stop(); return; }
      var box = root.getBoundingClientRect(), moving = false;
      cords.forEach(function (cord, key) {
        if (!calm && !(cord.dir > 0 && cord.k === 1)) {
          var t = Math.max(0, Math.min(1, (now - cord.start) / PLUG_MS));
          cord.k = cord.dir > 0 ? t : Math.min(cord.k, 1 - t);
        }
        if (cord.dir < 0 && cord.k <= 0) { cord.g.remove(); cords.delete(key); return; }
        if (cord.k < 1 || cord.dir < 0) moving = true;
        draw(cord, box);
      });
      if (moving) animate();
    }
    function animate() { if (!raf) raf = requestAnimationFrame(frame); }

    // ---- what the visitor can do
    function hush() {
      clearTimeout(talkTimer);
      if (!talking) return;
      talking.button.setAttribute('aria-pressed', 'false');
      talking = null;
      svg.classList.remove('voice');
      root.querySelectorAll('.lit').forEach(function (l) { l.classList.remove('lit'); });
      cords.forEach(function (c) { c.g.classList.remove('live'); });
    }
    function talk(p) {
      hush();
      clearTimeout(demo);
      talking = p;
      p.button.setAttribute('aria-pressed', 'true');
      var to = peersOf(p);
      svg.classList.add('voice');
      cords.forEach(function (c) { if (c.from === p && c.dir > 0) c.g.classList.add('live'); });
      to.forEach(function (q) {
        q.slots.forEach(function (s) { if (s.src === p) s.el.classList.add('lit'); });
      });
      say.textContent = to.length
        ? p.name + ' sends one stream. soli-sfu copies it to ' + names(to.map(function (q) { return q.name; })) + ', and to nobody else.'
        : p.name + ' is alone in this conversation, so soli-sfu forwards nothing.';
      talkTimer = setTimeout(hush, TALK_MS);
    }
    function summary() {
      var used = LINES.filter(function (n) { return people.some(function (p) { return p.line === n; }); }).length;
      var out = people.reduce(function (sum, p) { return sum + peersOf(p).length; }, 0);
      return 'Six people in ' + (used === 1 ? 'one conversation' : ['', '', 'two', 'three'][used] + ' conversations') +
        '. Each sends one stream, and soli-sfu sends ' + out + ' back out.';
    }
    function log(verb, list) {
      requests.replaceChildren();
      list.forEach(function (p, i) {
        var peers = peersOf(p).map(function (q) { return '"' + q.id + '"'; }).join(', ');
        var path = verb === 'POST' ? '/v1/sessions  ' : '/v1/sessions/' + p.session;
        requests.append(i ? '\n' : '', node('b', { textContent: verb }),
          ' ' + path + '  { "peers": [' + peers + '], … }');
      });
    }
    function move(p, line) {
      hush();
      clearTimeout(demo);
      var before = people.map(function (q) { return peersOf(q).length; });
      var old = p.line;
      p.line = line;
      rewire();
      say.textContent = p.name + ' joins conversation ' + line + '. ' + summary();
      log('PATCH', people.filter(function (q, i) {
        return q === p || q.line === old || q.line === line ? before[i] + peersOf(q).length > 0 : false;
      }));
    }

    var resize = new ResizeObserver(animate);
    resize.observe(root);
    function stop() {
      resize.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(talkTimer);
      clearTimeout(demo);
    }

    say.textContent = summary();
    log('POST', people);
    rewire();
    // Once, on arrival: show what a voice does. After that, the visitor drives.
    if (!calm) demo = setTimeout(function () { talk(people[0]); }, 1500);
    return stop;
  }

  // ------------------------------------------------------------- estimate
  var VOICE = 40, CAMERA = 600;   // kbps
  function rate(kbps) {
    if (kbps < 1000) return kbps + ' kbps';
    var m = kbps / 1000;
    return (m < 10 ? Math.round(m * 10) / 10 : Math.round(m)).toLocaleString('en') + ' Mbps';
  }
  function startEstimate(form) {
    function read(name) {
      var input = form.elements[name];
      var v = Math.round(Number(input.value));
      return Math.min(Number(input.max), Math.max(Number(input.min), v || Number(input.min)));
    }
    function update() {
      var groups = read('groups'), people = read('people'), cams = Math.min(read('cameras'), people);
      var up = VOICE + (cams ? CAMERA : 0);
      var into = groups * (people * VOICE + cams * CAMERA);
      form.elements.upload.value = rate(up);
      form.elements.mesh.value = rate(up * (people - 1));
      form.elements.egress.value = rate(into * (people - 1));
    }
    form.addEventListener('input', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    update();
  }

  // ----------------------------------------------------------------- init
  var stopBoard = null;
  function init() {
    var form = document.querySelector('form.estimator:not([data-ready])');
    if (form) { form.setAttribute('data-ready', ''); startEstimate(form); }

    var root = document.getElementById('board');
    if (root && root.hasAttribute('data-ready')) return;   // same page, running
    if (stopBoard) { stopBoard(); stopBoard = null; }
    if (!root) return;
    root.setAttribute('data-ready', '');
    stopBoard = startBoard(root);
  }
  init();
  document.addEventListener('soli:load', init);
})();
