// Syntax colour and copy buttons on code blocks.
//
// Soli's instant navigation swaps <body> without reloading and runs an
// external script once per tab, so init() runs on load and on `soli:load`,
// and skips the blocks it already handled. See CLAUDE.md in this directory.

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
      // the button sits on the sheet, not on the scrolling <pre>
      var pre = block.querySelector('pre');
      var sheet = document.createElement('div');
      sheet.className = 'sheet';
      pre.replaceWith(sheet);
      sheet.appendChild(pre);
      addCopy(sheet, function () { return pre.innerText.replace(/\n+$/, ''); });
    });
    document.querySelectorAll('.command:not([data-ready])').forEach(function (line) {
      line.dataset.ready = '';
      var code = line.querySelector('code');
      addCopy(line, function () { return code.textContent; });
    });
  }

  initCode();
  document.addEventListener('soli:load', initCode);
})();
