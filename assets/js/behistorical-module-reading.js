/* Shared module reading layout. Formatting only: original prompt text, draft
 * keys, coaching messages and Canvas records remain the authored originals. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.BH_MODULE_READING = api;
})(typeof window === 'object' ? window : null, function () {
  'use strict';

  function paragraphRanges(text, start, end) {
    if (start >= end) return [];
    const cuts = new Set([start, end]);
    const part = text.slice(start, end);
    const transitions = /[.!?]["\u201d\u2019']?\s+(?=(?:For EACH\b|For each\b|Then\b|Now\b|Write (?:a|an|your|one|two)\b|Answer each\b))/g;
    for (const match of part.matchAll(transitions)) {
      const trailingSpace = match[0].match(/\s+$/)[0].length;
      cuts.add(start + match.index + match[0].length - trailingSpace);
    }
    for (const match of part.matchAll(/\n\s*\n/g)) cuts.add(start + match.index);
    // Keep long prose readable at complete sentence boundaries. Never split
    // abbreviations or decimal dates with a homemade period regex.
    if (typeof Intl.Segmenter === 'function') {
      const sections = [...cuts].sort((a, b) => a - b);
      for (let i = 0; i < sections.length - 1; i++) {
        const section = text.slice(sections[i], sections[i + 1]);
        const sentences = new Intl.Segmenter('en', { granularity: 'sentence' }).segment(section);
        let beginning = 0;
        for (const sentence of sentences) {
          if (sentence.index - beginning > 220 && sentence.index + sentence.segment.length - beginning > 420) {
            cuts.add(sections[i] + sentence.index);
            beginning = sentence.index;
          }
        }
      }
    }
    const sorted = [...cuts].sort((a, b) => a - b);
    return sorted.slice(0, -1).map((from, i) => ({ start: from, end: sorted[i + 1], kind: 'paragraph' }));
  }

  function segments(value) {
    const text = String(value || '');
    const markers = [...text.matchAll(/\((\d{1,2}|[a-z])\)\s+/g)];
    let sequence = [];
    for (let i = 0; i < markers.length; i++) {
      const first = markers[i][1];
      if (first !== '1' && first !== 'a') continue;
      const candidate = [markers[i]];
      for (let j = i + 1; j < markers.length; j++) {
        const expected = first === '1' ? String(candidate.length + 1) : String.fromCharCode(97 + candidate.length);
        if (markers[j][1] !== expected) break;
        candidate.push(markers[j]);
      }
      if (candidate.length > 1) { sequence = candidate; break; }
    }
    if (!sequence.length) return paragraphRanges(text, 0, text.length);
    const first = sequence[0].index;
    const last = sequence[sequence.length - 1].index;
    // A new instruction after the final choice belongs below the list, not
    // inside the last source card. Sentence-length breaks alone do not end it.
    const followup = text.slice(last).match(/[.!?]["\u201d\u2019']?\s+(?=(?:For EACH\b|For each\b|Then\b|Now\b|Write\b|Using the Writing Move\b|Answer each\b))/);
    const listEnd = followup ? last + followup.index + followup[0].trimEnd().length : text.length;
    const choices = /\b(?:choose|sources|documents|statements)\b/i.test(text.slice(Math.max(0, first - 200), first));
    return [
      ...paragraphRanges(text, 0, first),
      ...sequence.map((match, i) => ({ start: match.index, end: sequence[i + 1] ? sequence[i + 1].index : listEnd, kind: choices ? 'choice' : 'item' })),
      ...paragraphRanges(text, listEnd, text.length)
    ];
  }

  function formatElement(element) {
    if (element.dataset.readingLayout || element.querySelector('p,ul,ol,table,blockquote,textarea,button,[id]')) return;
    const text = element.textContent;
    const parts = segments(text);
    if (parts.length < 2) return;
    const doc = element.ownerDocument;
    const walker = doc.createTreeWalker(element, 4); // SHOW_TEXT
    const nodes = [];
    let node, offset = 0;
    while ((node = walker.nextNode())) { nodes.push({ node, start: offset, end: offset + node.length }); offset += node.length; }
    if (!nodes.length) return;
    const copy = (start, end) => {
      const from = nodes.find(item => item.end > start) || nodes[nodes.length - 1];
      const to = nodes.find(item => item.end >= end) || nodes[nodes.length - 1];
      const range = doc.createRange();
      range.setStart(from.node, Math.max(0, start - from.start));
      range.setEnd(to.node, Math.min(to.node.length, end - to.start));
      return range.cloneContents();
    };
    const phrasing = element.tagName === 'P' || element.tagName === 'SPAN';
    const replacement = phrasing ? doc.createElement('div') : element.cloneNode(false);
    if (phrasing) for (const attr of element.attributes) replacement.setAttribute(attr.name, attr.value);
    replacement.classList.add('module-reading-text');
    replacement.dataset.readingLayout = 'true';
    let list = null;
    for (const part of parts) {
      if (part.kind === 'paragraph') {
        list = null;
        const p = doc.createElement('p');
        p.append(copy(part.start, part.end));
        replacement.append(p);
      } else {
        if (!list) {
          list = doc.createElement('ol');
          list.setAttribute('role', 'list');
          list.className = 'module-reading-list' + (part.kind === 'choice' ? ' module-reading-choices' : '');
          replacement.append(list);
        }
        const li = doc.createElement('li');
        li.append(copy(part.start, part.end));
        list.append(li);
      }
    }
    element.replaceWith(replacement);
  }

  function enhance(root) {
    if (!root) return;
    root.classList.add('module-reading-layout');
    root.querySelectorAll('.prompt-box > p, .card > p, .foundation-card > p, .dark-callout > p, .question, .coach-prompt > span').forEach(formatElement);
    root.querySelectorAll('.prompt-box').forEach(box => {
      const field = box.querySelector('textarea.response-area');
      if (!field || !field.id || box.querySelector('.module-response-label')) return;
      const label = box.ownerDocument.createElement('label');
      label.htmlFor = field.id;
      label.className = 'module-response-label';
      label.textContent = 'Write your response';
      field.before(label);
    });
  }

  return { segments, enhance };
});
