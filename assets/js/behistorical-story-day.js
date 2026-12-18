/* BeHistorical story days: the short Wednesday version, autosave, and copy
 * for Canvas. Built pages: stories/*.html, from scripts/build-story-days.js.
 *
 * ?short=1 in the address shows the short Wednesday version: it hides every
 * element marked .full-only and shows every .short-only. The Canvas
 * assignment for a Wednesday class links to that address, so the teacher,
 * not the student, chooses the version.
 *
 * Writing is saved on this device only (localStorage), under one key per
 * story. Nothing is sent anywhere: the student copies the work and pastes it
 * into Canvas. Copying is rich first (HTML and plain text), then a selected
 * off-screen copy, then plain text, and if the browser refuses all three, the
 * text is shown for the student to copy by hand. Never throws: a browser that
 * refuses storage loses autosave, not the page.
 */
(function () {
  'use strict';
  var body = document.body;
  var slug = body.getAttribute('data-story');
  var form = document.querySelector('.sd-form');
  if (!slug || !form) return;

  var short = false;
  try { short = new URLSearchParams(window.location.search).get('short') === '1'; } catch (e) {}
  if (short) body.classList.add('is-short');

  var KEY = 'behistorical-story-' + slug;
  var status = document.getElementById('sd-status');
  var copyBtn = document.getElementById('sd-copy');

  function say(text) { if (status) status.textContent = text; }

  function visibleParts() {
    return Array.prototype.slice.call(form.querySelectorAll('.sd-part')).filter(function (el) {
      return !(short && el.classList.contains('full-only'));
    });
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }

  function save() {
    var data = { answers: {} };
    Array.prototype.forEach.call(form.querySelectorAll('.sd-part'), function (el) {
      data.answers[el.getAttribute('data-part')] = el.querySelector('textarea').value;
    });
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
      say('Saved on this device.');
    } catch (e) {
      say('This browser is not saving your writing. Copy it into Canvas before you leave the page.');
    }
  }

  var saved = load();
  Array.prototype.forEach.call(form.querySelectorAll('.sd-part'), function (el) {
    var value = saved.answers && saved.answers[el.getAttribute('data-part')];
    if (typeof value === 'string') el.querySelector('textarea').value = value;
  });

  var timer = null;
  form.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(save, 400);
  });

  function text(el, sel) {
    var node = el.querySelector(sel);
    return node ? node.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildDocument() {
    var title = document.querySelector('h1').textContent.trim();
    var eyebrow = text(document, '.sd-eyebrow');
    var question = text(document, '.sd-question-text');
    var prompt = text(document, '.sd-prompt');
    var version = short ? 'Short Wednesday version' : 'Regular version';
    var parts = visibleParts().map(function (el) {
      return { code: el.getAttribute('data-part'), label: text(el, '.sd-part-label'), prompt: text(el, '.sd-part-prompt'), answer: el.querySelector('textarea').value.trim() };
    });

    var plain = [eyebrow, title, version, '', 'Question: ' + question];
    if (prompt) plain.push('Prompt: ' + prompt);
    parts.forEach(function (p) {
      plain.push('', p.label + '. ' + p.prompt, 'My response:', p.answer || '(blank)');
    });

    var html = '<div>' +
      '<p style="font-size:10pt;margin:0 0 4px">' + escapeHtml(eyebrow) + ' &middot; ' + escapeHtml(version) + '</p>' +
      '<h2 style="font-size:24pt;margin:0 0 8px">' + escapeHtml(title) + '</h2>' +
      '<p style="font-size:11pt;margin:0 0 6px"><strong>Question:</strong> ' + escapeHtml(question) + '</p>' +
      (prompt ? '<p style="font-size:11pt;margin:0 0 6px"><strong>Prompt:</strong> ' + escapeHtml(prompt) + '</p>' : '') +
      parts.map(function (p) {
        return '<h3 style="font-size:16pt;margin:14px 0 4px">' + escapeHtml(p.label) + '</h3>' +
          '<p style="font-size:11pt;font-weight:bold;margin:0 0 4px">' + escapeHtml(p.prompt) + '</p>' +
          '<p style="font-size:10.5pt;font-weight:bold;margin:0 0 2px">My response:</p>' +
          (p.answer ? p.answer.split(/\n\s*\n/).map(function (para) {
            return '<p style="font-size:11pt;margin:0 0 6px">' + escapeHtml(para).replace(/\n/g, '<br>') + '</p>';
          }).join('') : '<p style="font-size:11pt;margin:0 0 6px">(blank)</p>');
      }).join('') +
      '</div>';

    var blanks = parts.filter(function (p) { return !p.answer; }).map(function (p) { return p.code; });
    var word = parts.length ? parts[0].label.split(' ')[0] : 'Part';
    return { plain: plain.join('\n'), html: html, blanks: blanks, word: word };
  }

  function copySelected(html) {
    var holder = document.createElement('div');
    holder.setAttribute('contenteditable', 'true');
    holder.style.position = 'fixed';
    holder.style.left = '-9999px';
    holder.innerHTML = html;
    document.body.appendChild(holder);
    var range = document.createRange();
    range.selectNodeContents(holder);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    sel.removeAllRanges();
    document.body.removeChild(holder);
    return ok;
  }

  function showForHand(plain) {
    var box = document.getElementById('sd-manual');
    if (!box) {
      box = document.createElement('textarea');
      box.id = 'sd-manual';
      box.className = 'sd-manual';
      box.setAttribute('readonly', 'readonly');
      box.setAttribute('aria-label', 'Your work, ready to copy by hand');
      copyBtn.parentNode.parentNode.insertBefore(box, copyBtn.parentNode.nextSibling);
    }
    box.value = plain;
    box.focus();
    box.select();
  }

  function done(doc) {
    if (doc.blanks.length) {
      var one = doc.blanks.length === 1;
      // "Part B is", "Steps 1 and 4 are", "Steps 1, 2, and 4 are"
      var b = doc.blanks;
      var list = one ? b[0] : b.length === 2 ? b[0] + ' and ' + b[1] : b.slice(0, -1).join(', ') + ', and ' + b[b.length - 1];
      say('Copied, but ' + doc.word + (one ? ' ' : 's ') + list + (one ? ' is' : ' are') + ' still blank. Finish ' + (one ? 'it' : 'them') + ', then copy again.');
    } else {
      say('Copied. Paste it into the Canvas assignment and submit.');
    }
  }

  copyBtn.addEventListener('click', function () {
    save();
    var doc = buildDocument();
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      var item = new window.ClipboardItem({
        'text/html': new Blob([doc.html], { type: 'text/html' }),
        'text/plain': new Blob([doc.plain], { type: 'text/plain' })
      });
      navigator.clipboard.write([item]).then(function () { done(doc); }, function () { fallback(doc); });
    } else {
      fallback(doc);
    }
  });

  function fallback(doc) {
    if (copySelected(doc.html)) { done(doc); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(doc.plain).then(function () { done(doc); }, function () {
        showForHand(doc.plain);
        say('Your browser blocked copying. Your work is selected in the box below: press Ctrl+C (or Command+C on a Mac) to copy it.');
      });
      return;
    }
    showForHand(doc.plain);
    say('Your browser blocked copying. Your work is selected in the box below: press Ctrl+C (or Command+C on a Mac) to copy it.');
  }
})();
