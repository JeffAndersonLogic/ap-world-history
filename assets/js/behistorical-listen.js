/* BeHistorical section and chapter narration. Prefer a pre-rendered recording
 * matching the visible text. The device voice also works offline. */

(function () {
  'use strict';

  /* ── landing on a link target ────────────────────────────────────────────
   *
   * Not narration, but this is the one script an eBook volume loads, so it
   * lives here, above the early return a browser with no speech engine takes.
   * The hub's "Read Unit N by Region" button links ebook/unit-N.html#part-by-
   * region. With smooth scrolling on, the browser starts gliding toward the
   * target before the page has finished laying out (fonts swap in, the Listen
   * controls are built), and the glide ends tens of thousands of pixels from
   * where the target now is: measured 2026-11-21, 23,651px short on a phone.
   * So once layout settles the target is scrolled to again, instantly. Only
   * on load and only for a fragment that names a real element; a student who
   * has already started scrolling is left alone. */
  (function settleHash() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    if (!id) return;
    var moved = false;
    function stop() { moved = true; }
    window.addEventListener('wheel', stop, { passive: true, once: true });
    window.addEventListener('touchstart', stop, { passive: true, once: true });
    window.addEventListener('keydown', stop, { once: true });
    function land() {
      var el = !moved && document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    function settle() {
      land();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(land, 50); });
      setTimeout(land, 400);
    }
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
  })();

  /* The four supported rates, and the only four. A free-form number box invites
     0.1x, which sounds like a fault rather than a setting. */
  var RATES = [0.75, 1, 1.25, 1.5];
  var DEFAULT_RATE = 1;
  var RATE_KEY = 'behistorical-listen-rate';

  /* Chunk ceiling, in characters. See splitLong() for why this number exists. */
  var MAX_CHUNK = 220;

  var synth = window.speechSynthesis;
  var Utterance = window.SpeechSynthesisUtterance;

  var deviceSpeech = !!(synth && typeof Utterance === 'function' &&
    typeof synth.speak === 'function' && typeof synth.cancel === 'function');
  var recordings = typeof window.Audio === 'function';

  if (!recordings && !deviceSpeech) return;

  /* ── stored rate ─────────────────────────────────────────────────────────
   * localStorage can throw outright: Chrome raises SecurityError when site data
   * is blocked, and a managed Chromebook profile is exactly where that setting
   * gets turned on. A student losing their speed preference is a nuisance; a
   * student losing the whole feature because reading a preference threw is not.
   */
  function readRate() {
    var raw = null;
    try { raw = window.localStorage.getItem(RATE_KEY); } catch (e) { return DEFAULT_RATE; }
    var n = parseFloat(raw);
    /* Validated against the list rather than merely range-checked, so a hand
       edited or corrupted value falls back to 1x instead of being honoured. */
    return RATES.indexOf(n) === -1 ? DEFAULT_RATE : n;
  }

  function writeRate(rate) {
    try { window.localStorage.setItem(RATE_KEY, String(rate)); } catch (e) { /* not fatal */ }
  }

  var rate = readRate();

  /* ── text extraction ─────────────────────────────────────────────────────
   *
   * Deliberately not section.innerText. That would read the section number
   * watermark, the control labels this file just injected, and on a chapter
   * opener the words "Back to contents", none of which is the reading.
   *
   * The walk is generic rather than a list of known class names, and that is
   * the point: a component added to the deep-reading renderer next term is
   * narrated correctly the day it ships, with nothing here to update. What the
   * walk knows is structure, not content:
   *
   *   - anything excluded is excluded by attribute or by element type, so a
   *     future exclusion is one data-no-narrate in the renderer,
   *   - a chunk boundary is "this element is not inline", taken from the
   *     computed style rather than a tag list, which is what puts the block
   *     label of a callout on its own line and leaves a <span class="kt"> or an
   *     <em> inside the sentence where the author put it,
   *   - text is only ever emitted at a boundary flush, so a wrapper cannot
   *     contribute its children's text a second time.
   */
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEMPLATE: 1, NAV: 1, BUTTON: 1, SELECT: 1, LABEL: 1, OPTION: 1 };

  function skipped(el) {
    if (SKIP_TAGS[el.tagName]) return true;
    if (el.hasAttribute('data-no-narrate')) return true;
    if (el.hasAttribute('hidden')) return true;
    /* A closed <details> (the folded "What the College Board says" box): its
       summary is on the page and is read; the rest is not on screen, so it is
       not read either, until the student opens it. Computed style cannot tell
       us this, because the hidden children keep their own display value. */
    var parent = el.parentElement;
    if (parent && parent.tagName === 'DETAILS' && !parent.open && el.tagName !== 'SUMMARY') return true;
    if (el.getAttribute('aria-hidden') === 'true') return true;
    var cs = window.getComputedStyle(el);
    /* Off-screen and collapsed content is not on the page for a reading
       student, so it is not in the narration either. */
    if (cs.display === 'none' || cs.visibility === 'hidden') return true;
    return false;
  }

  function isInline(el) {
    var d = window.getComputedStyle(el).display;
    return d.indexOf('inline') === 0 || d === 'contents';
  }

  function collect(root) {
    var chunks = [];
    var buffer = [];

    function flush() {
      var text = clean(buffer.join(''));
      buffer.length = 0;
      /* A run with no letter or digit in it (a lone bracket or full stop left
         between two inline elements) is not something a student can hear as
         words, and spoken alone it is a blip of silence or the word "period". */
      if (text && /[A-Za-z0-9]/.test(text)) chunks.push(text);
    }

    function walk(node) {
      for (var n = node.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3) { buffer.push(n.nodeValue); continue; }
        if (n.nodeType !== 1) continue;
        /* A line break is a boundary the author drew on purpose. Read as
           inline it joins the last word of one line to the first of the next
           with no pause, which is how a list set with <br> came out as one
           run-on sentence. */
        if (n.tagName === 'BR') { flush(); continue; }
        if (skipped(n)) continue;
        if (isInline(n)) { walk(n); } else { flush(); walk(n); flush(); }
      }
    }

    walk(root);
    flush();

    var out = [];
    for (var i = 0; i < chunks.length; i++) {
      var pieces = splitLong(sentence(chunks[i]));
      for (var j = 0; j < pieces.length; j++) out.push(pieces[j]);
    }
    return out;
  }

  /**
   * Normalize one run of text for speech. This changes how the words are
   * spoken, never which words they are: no summarizing, no rewording, no
   * simplifying of the history to suit the synthesizer.
   */
  function clean(text) {
    return String(text)
      .replace(/[\u200b-\u200d\ufeff]/g, '')      // zero-width joiners, silent but not to a parser
      .replace(/\u00a0/g, ' ')                    // &nbsp; is a space, and reads as one
      /* The interpunct is a visual separator in the dates line and the chapter
         return line. Spoken raw, some engines say "middle dot" and some say
         nothing at all, and either way the phrase runs on. A comma is the pause
         the typography was drawing. */
      .replace(/\s*[\u00b7\u2022]\s*/g, ', ')
      /* Em and en dashes are banned from prose by the house style and should
         never appear, but a synthesizer reading one aloud as "dash" is a bad
         enough surprise to be worth defending against. */
      .replace(/\s*[\u2013\u2014]\s*/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * End a chunk with a stop, so the engine takes a breath between a heading and
   * the paragraph under it instead of running them into one sentence. Headings
   * and date lines carry no terminal punctuation of their own.
   */
  function sentence(text) {
    return /[.!?:;,]$/.test(text) ? text : text + '.';
  }

  /**
   * Split a long chunk at sentence boundaries.
   *
   * Chromium stops speaking part way through a long utterance, a defect old
   * enough to have its own folklore of workarounds, most of which involve
   * calling pause() and resume() on a timer. That trick fights the real pause
   * button for control of the same state, so it is not used here. Feeding the
   * engine one paragraph at a time, and splitting a long paragraph at its
   * sentences, keeps every utterance short enough that the bug has no room to
   * appear, and it costs nothing else: playback is already sequential.
   *
   * MAX_CHUNK is a soft ceiling. A sentence longer than it is left whole rather
   * than cut mid-clause, because a wrong pause is worse than a long utterance.
   */
  function splitLong(text) {
    if (text.length <= MAX_CHUNK) return [text];
    var parts = sentences(text);
    var out = [];
    var current = '';
    for (var i = 0; i < parts.length; i++) {
      var piece = parts[i].trim();
      if (!piece) continue;
      if (current && (current.length + 1 + piece.length) > MAX_CHUNK) {
        out.push(current);
        current = piece;
      } else {
        current = current ? current + ' ' + piece : piece;
      }
    }
    if (current) out.push(current);
    return out;
  }

  /**
   * The sentences of a run of text, cut only where a sentence really ends.
   *
   * A full stop is a sentence end only when a space or the end of the text
   * follows it, and the word before it is not an abbreviation. The first rule
   * is what keeps "Topic 4.5" and "1.5 million" whole: cutting at every full
   * stop turned them into "Topic 4." and "5", spoken as two sentences or across
   * two utterances, 51 times in the Unit 4 regional chapters alone. The second
   * keeps "c. 1450" and "St. Petersburg" in one piece.
   */
  var ABBREVIATIONS = /(?:^|[\s(])(?:c|ca|St|Mr|Mrs|Dr|vs|etc|e\.g|i\.e|U\.S|[A-Z])\.$/;

  function sentences(text) {
    var out = [];
    var start = 0;
    var re = /[.!?]+(?=\s|$)/g;
    var m;
    while ((m = re.exec(text))) {
      var end = m.index + m[0].length;
      if (m[0] === '.' && ABBREVIATIONS.test(text.slice(start, end))) continue;
      var piece = text.slice(start, end).trim();
      if (piece) out.push(piece);
      start = end;
    }
    var rest = text.slice(start).trim();
    if (rest) out.push(rest);
    return out.length ? out : [text];
  }

  /* ── voice selection ─────────────────────────────────────────────────────
   *
   * The browser's default voice is often the worst one installed, and this is
   * the single biggest thing separating narration a student will use from
   * narration a student turns off after one paragraph.
   *
   * So a voice is chosen, but never pinned. Every candidate is scored, the best
   * one is used, and if nothing scores above zero the utterance is left with no
   * voice at all, which is exactly the browser default this file started with.
   * Naming one specific voice would mean silence for any student whose device
   * does not have it, and device voice sets differ by platform, by ChromeOS
   * build and by profile.
   *
   * ── What this can and cannot reach ──────────────────────────────────────
   *
   * **Chrome, including Chromebooks: this is the win.** Chrome exposes Google's
   * network voices alongside the local ones and does not select them by
   * default. They are markedly better and they are what this ranking finds.
   *
   * **Edge**: the "Natural" voices, same idea.
   *
   * **iOS, including Chrome on an iPhone: this cannot help, and nothing else on
   * a page can either.** Every browser on iOS is WebKit underneath, and WebKit
   * deliberately withholds the downloadable voices from the web. Apple's own
   * engineer, on their developer forum: "it is expected that with Web Speech
   * APIs only the pre-installed voices are available. Optionally downloadable
   * voices are not available." A student can download an excellent voice in
   * Settings, Accessibility, Spoken Content, and a web page still cannot use
   * it. iOS is also unreliable about the voices it does list: asking for Alex
   * returns Samantha. What a page gets there is the pre-installed compact
   * voice, and the only better route on that device is iOS's own Speak Screen
   * or Safari's Listen to Page, both of which do use the downloaded voices.
   * See the eBook narration section of CLAUDE.md.
   *
   * **macOS Safari**: the downloadable voices are withheld here too, but the
   * novelty voices are not, which is why they are scored into the floor below.
   * "Bad News" and "Zarvox" are real entries in getVoices() and one of them
   * being picked for a chapter on the Neolithic is a live possibility.
   */

  /* Apple's novelty and legacy voices. These are jokes and 1980s synthesizers,
     they are returned by getVoices() alongside the real ones, and none of them
     may ever read a reading. Matched on the whole name, so a real voice that
     merely contains one of these words is unaffected. */
  var NOVELTY = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|princess|bruce|agnes|victoria|grandma|grandpa|rocko|shelley|sandy|eddy|flo|reed|hysterical)$/i;

  var chosenVoice;            // undefined until resolved, null means browser default
  var networkVoiceRefused = false;   // set when a network voice has failed once

  function scoreVoice(voice, full) {
    var name = String(voice.name || '');
    var uri = String(voice.voiceURI || '').toLowerCase();
    var lang = String(voice.lang || '').toLowerCase().replace('_', '-');

    var score = 0;

    /* The single strongest signal on Chrome and Edge. A voice that is not a
       local service is a server-rendered one, and on both browsers those are
       the good ones. */
    if (voice.localService === false) score += 6;

    if (/natural/i.test(name)) score += 5;          // Edge
    if (/^google/i.test(name)) score += 4;          // Chrome and ChromeOS

    /* macOS quality tiers. Present in the voiceURI rather than the name, and
       currently unreachable from the web on Apple platforms, but scored anyway
       so this keeps working if WebKit ever changes its mind. */
    if (uri.indexOf('premium') !== -1) score += 3;
    if (uri.indexOf('enhanced') !== -1) score += 2;
    if (uri.indexOf('compact') !== -1) score -= 1;

    if (lang === full) score += 1;                  // en-US over en-GB when the page says so

    /* The browser's own pick, weighted enough to win any tie. The engine knows
       things about the device that a name and a URI do not, so it is only
       overruled by a positive quality signal, never by a coin toss. */
    if (voice['default']) score += 2;

    return score;
  }

  /**
   * The chosen voice, or null for the browser default.
   *
   * Resolved lazily and memoized, because getVoices() returns an empty array on
   * the first call in Chrome and fills in asynchronously afterwards. Resolving
   * at speak time rather than at load time means the list is populated by the
   * time anybody clicks, without a voiceschanged listener that has to be right
   * about when it fires.
   */
  function resolveVoice() {
    if (chosenVoice !== undefined) return chosenVoice;

    var voices;
    try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
    if (!voices.length) return null;              // not loaded yet, try again next chunk

    var full = String(document.documentElement.lang || 'en').toLowerCase().replace('_', '-');
    var want = full.split('-')[0];

    var best = null, bestScore = -Infinity;
    for (var i = 0; i < voices.length; i++) {
      var voice = voices[i];

      var lang = String(voice.lang || '').toLowerCase().replace('_', '-');
      if (lang.split('-')[0] !== want) continue;  // never read English in a French voice

      /* Jokes and 1980s synthesizers, dropped rather than scored low, so no
         combination of other signals can ever float one back up. */
      if (NOVELTY.test(String(voice.name || '').trim())) continue;

      /* A network voice has already failed once this session, so the wifi is
         not to be trusted with the rest of the chapter. Excluded outright
         rather than merely marked down: "Google US English" still earns four
         points from its name alone, which is enough to win the retry and fail
         again in exactly the same way. */
      if (networkVoiceRefused && voice.localService === false) continue;

      var score = scoreVoice(voice, full);
      if (score > bestScore) { bestScore = score; best = voice; }
    }

    /* The best candidate, explicitly, rather than a threshold above which the
       engine's default is left in place. Deferring to the default is what
       produced a novelty voice reading a chapter in the first place, and a
       deterministic choice is the point of the exercise. When there is no
       candidate at all, null leaves the engine to it, unchanged. */
    chosenVoice = best;
    return chosenVoice;
  }

  // Include the visible transcript in the asset name. Expanding a details box
  // or revising a paragraph selects a different recording automatically.
  function recordingName(section, chunks) {
    var text = chunks.join('\n');
    var hash = 2166136261;
    for (var i = 0; i < text.length; i++) {
      hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    }
    return section.id + '-' + text.length + '-' + (hash >>> 0).toString(16) + '.mp3';
  }

  // The offline renderer runs this exact extractor against the built volumes.
  window.BeHistoricalRecording = Object.freeze({
    transcript: collect,
    filename: recordingName
  });

  /* ── playback ────────────────────────────────────────────────────────────
   *
   * One active entry, page-wide, and one session token.
   *
   * The token is what keeps a cancelled narration from resurrecting the next
   * one. Chrome fires the current utterance's `end` handler when cancel() is
   * called, which is indistinguishable from a natural finish at the handler
   * itself; without a token, cancelling section A during its third paragraph
   * would advance A to its fourth and speak it over section B. Every callback
   * checks the token it was created under and does nothing if the session has
   * moved on.
   */
  var active = null;      // the entry currently playing or paused
  var session = 0;        // bumped by every start and every stop

  /* "Listen to the whole chapter": the sections still to come, in order. Set
     only by the chapter button, cleared by Stop and by any other Listen press,
     so a student who starts one section by hand gets exactly one section. */
  var chain = [];

  var sharedAudio = null;
  var player = null;
  var loadTimer;
  var volume = location.pathname.split('/').pop().replace(/\.html$/, '');
  var releaseBase = 'https://github.com/JeffAndersonLogic/ap-world-history/releases/download/ebook-audio-v1-';

  function clearPlayer() {
    clearTimeout(loadTimer);
    if (!player) return;
    player.onplaying = player.onended = player.onerror = player.onprogress = null;
    player.pause();
    player.removeAttribute('src');
    player.load();
    player = null;
  }

  function playRecording(entry, token) {
    if (!sharedAudio) sharedAudio = new Audio();
    var audio = player = sharedAudio;
    function fallback() {
      if (token !== session || player !== audio) return;
      clearPlayer();
      if (!deviceSpeech) {
        finish(token);
        entry.status.textContent = 'Recording unavailable. Try again.';
        return;
      }
      // Respect a pause pressed while the recording was loading.
      if (entry.state === 'paused') { entry.awaitingSpeech = true; return; }
      entry.status.textContent = 'Listening with device voice';
      speakNext(token);
    }
    function waitForData() {
      clearTimeout(loadTimer);
      loadTimer = setTimeout(fallback, 30000);
    }
    audio.onprogress = waitForData;
    audio.onplaying = function () {
      if (player !== audio || token !== session) return;
      clearTimeout(loadTimer);
      audio.onprogress = null;
      entry.status.textContent = 'Listening';
    };
    audio.onended = function () { if (player === audio) finish(token, true); };
    audio.onerror = fallback;
    audio.src = releaseBase + encodeURIComponent(volume) + '/' +
      encodeURIComponent(recordingName(entry.section, entry.chunks));
    audio.playbackRate = rate;
    entry.status.textContent = 'Loading recording…';
    waitForData();
    // Call play inside the button gesture for Safari on iPhone.
    try {
      var promise = audio.play();
      if (promise) promise.catch(function (e) {
        if (e.name !== 'AbortError') fallback();
      });
    } catch (e) { fallback(); }
  }

  function start(entry, keepChain) {
    var chunks = collect(entry.section);
    if (!chunks.length) return;               // nothing to read, so nothing to do

    var queued = keepChain ? chain : [];
    stop();                                   // cancels whatever else was talking
    chain = queued;
    session++;
    var token = session;

    active = entry;
    entry.chunks = chunks;
    entry.index = 0;
    entry.awaitingSpeech = false;
    setState(entry, 'playing');

    /* Deferred by one turn on purpose. In Chrome a speak() issued in the same
       task as a cancel() is sometimes swallowed, which shows up as a Listen
       button that does nothing on the second section a student tries. */
    if (recordings) playRecording(entry, token);
    else window.setTimeout(function () { speakNext(token); }, 0);
  }

  function speakNext(token) {
    if (token !== session || !active) return;

    if (active.index >= active.chunks.length) { finish(token, true); return; }

    var utterance = new Utterance(active.chunks[active.index]);
    utterance.rate = rate;
    utterance.lang = document.documentElement.lang || 'en';

    /* A deliberately chosen voice when one scored, the browser's own default
       when none did. See resolveVoice() above. The language is taken from the
       voice when there is one, because a voice and a lang that disagree is
       undefined behaviour and some engines resolve it by ignoring the voice. */
    var voice = resolveVoice();
    if (voice) {
      utterance.voice = voice;
      if (voice.lang) utterance.lang = voice.lang;
    }

    utterance.onend = function () {
      if (token !== session || !active) return;
      active.index++;
      speakNext(token);
    };

    /* A cancel() raises `error` with reason "interrupted" or "canceled" in some
       builds and only `end` in others. The token check swallows both, so this
       handler only ever runs for a genuine synthesis failure. */
    utterance.onerror = function (event) {
      if (token !== session || !active) return;
      if (event && (event.error === 'interrupted' || event.error === 'canceled')) return;

      /* A network voice on a dropped connection fails here, and a classroom is
         exactly where that happens. Rather than reporting the section as
         broken, the network voices are refused for the rest of the session, the
         choice is recomputed, and this same chunk is spoken again on whatever
         local voice the device has. One retry, and only for a voice that could
         plausibly have been the cause, so a genuinely failing engine still
         stops instead of looping. */
      if (voice && voice.localService === false && !networkVoiceRefused) {
        networkVoiceRefused = true;
        chosenVoice = undefined;
        speakNext(token);
        return;
      }

      finish(token);
    };

    active.utterance = utterance;
    try {
      synth.speak(utterance);
    } catch (e) {
      finish(token);                          // never leave a section stuck on "Listening"
    }
  }

  function finish(token, natural) {
    if (token !== session) return;
    var entry = active;
    active = null;
    session++;
    clearPlayer();
    if (entry) setState(entry, 'idle');
    /* A section that reached its end, in a chapter being read through, hands
       on to the next section, and the page follows so the words being spoken
       are the words on screen. An error ends the chain instead. */
    if (natural && chain.length) {
      var next = chain.shift();
      try { next.section.scrollIntoView({ block: 'start' }); } catch (e) { /* still read it */ }
      start(next, true);
      return;
    }
    chain = [];
  }

  function stop() {
    chain = [];
    session++;
    var entry = active;
    active = null;
    try { if (deviceSpeech) synth.cancel(); } catch (e) { /* nothing left to cancel */ }
    clearPlayer();
    if (entry) setState(entry, 'idle');
  }

  function togglePause() {
    if (!active) return;
    if (active.state === 'playing') {
      try { if (player) player.pause(); else if (!active.awaitingSpeech) synth.pause(); } catch (e) { return; }
      setState(active, 'paused');
    } else if (active.state === 'paused') {
      setState(active, 'playing');
      if (player) {
        var token = session;
        player.play().catch(function (e) {
          if (token === session && player && e.name !== 'AbortError') player.onerror();
        });
      } else if (active.awaitingSpeech) {
        active.awaitingSpeech = false;
        speakNext(session);
      } else {
        try { synth.resume(); } catch (e) { stop(); }
      }
    }
  }

  /* ── controls ────────────────────────────────────────────────────────────
   *
   * Real buttons, in the document, in reading order, with their state carried
   * by their own labels rather than by colour or by an ARIA attribute. The
   * "Listening" indicator is text as well as a border change for the same
   * reason: colour alone is not a state anyone can be required to see.
   */
  function setState(entry, state) {
    entry.state = state;
    entry.root.setAttribute('data-state', state);

    var playing = state === 'playing';
    var paused = state === 'paused';
    var busy = playing || paused;

    entry.toggle.disabled = !busy;
    entry.stop.disabled = !busy;

    /* One button, so its visible label and its accessible name move together
       and cannot disagree: the accessible name is the visible word plus the
       section, and both come from the same assignment. */
    entry.toggleLabel.textContent = paused ? 'Resume' : 'Pause';

    entry.status.textContent = playing ? 'Listening' : paused ? 'Paused' : '';
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /** A span that is read aloud by a screen reader and never seen. It is how
   *  forty-three buttons reading "Listen to this section" stay tellable apart
   *  in a list of links and buttons without shouting the section name at a
   *  sighted reader who can already see which section they are in. */
  function hidden(text) {
    return el('span', 'bh-vh', text);
  }

  function buildControls(section, index) {
    var label = section.getAttribute('data-listen-label') || 'this section';
    var mount = section.querySelector('[data-listen-mount]');
    if (!mount) {
      mount = el('div', null);
      mount.setAttribute('data-listen-mount', '');
      section.insertBefore(mount, section.firstChild);
    }

    var root = el('div', 'bh-listen');
    root.setAttribute('data-state', 'idle');
    /* The controls sit inside the section they narrate, so without this the
       extractor would read them: the buttons and the select are excluded by
       element type, but the status region is a plain span and "Listening" would
       be spoken as the first line of every section. The renderer marks its
       mount too; this covers the fallback mount built a few lines above. */
    root.setAttribute('data-no-narrate', '');

    var play = el('button', 'bh-listen-btn bh-listen-play');
    play.type = 'button';
    play.appendChild(document.createTextNode('Listen to this section'));
    play.appendChild(hidden(': ' + label));

    var toggle = el('button', 'bh-listen-btn bh-listen-toggle');
    toggle.type = 'button';
    var toggleLabel = el('span', null, 'Pause');
    toggle.appendChild(toggleLabel);
    toggle.appendChild(hidden(' narration of ' + label));

    var stopBtn = el('button', 'bh-listen-btn bh-listen-stop');
    stopBtn.type = 'button';
    stopBtn.appendChild(document.createTextNode('Stop'));
    stopBtn.appendChild(hidden(' narration of ' + label));

    /* A native select with a visible label, not a custom widget and not a
       cycling button. It is keyboard operable, it announces its own value, and
       it says what the current speed is without being clicked four times. */
    var speed = el('span', 'bh-listen-speed');
    var id = 'bh-listen-rate-' + (section.id || String(index));
    var labelEl = el('label', null, 'Speed');
    labelEl.setAttribute('for', id);
    var select = el('select', 'bh-listen-rate');
    select.id = id;
    for (var i = 0; i < RATES.length; i++) {
      var option = el('option', null, RATES[i] + 'x');
      option.value = String(RATES[i]);
      if (RATES[i] === rate) option.selected = true;
      select.appendChild(option);
    }
    speed.appendChild(labelEl);
    speed.appendChild(select);

    /* role="status" rather than aria-live, because a status region is what this
       is. It is the one place ARIA earns its place here: the state change has
       no other announcement, and the alternative is moving focus, which would
       take the student out of the paragraph they are reading. */
    var status = el('span', 'bh-listen-status');
    status.setAttribute('role', 'status');

    root.appendChild(play);
    root.appendChild(toggle);
    root.appendChild(stopBtn);
    root.appendChild(speed);
    root.appendChild(status);
    mount.appendChild(root);

    var entry = {
      section: section, root: root, label: label,
      toggle: toggle, toggleLabel: toggleLabel,
      stop: stopBtn, status: status, select: select,
      chunks: [], index: 0, state: 'idle'
    };

    play.addEventListener('click', function () { start(entry); });
    toggle.addEventListener('click', function () {
      if (active === entry) togglePause();
    });
    stopBtn.addEventListener('click', function () {
      if (active === entry) stop();
    });
    select.addEventListener('change', function () {
      var next = parseFloat(select.value);
      if (RATES.indexOf(next) === -1) next = DEFAULT_RATE;
      rate = next;
      writeRate(rate);
      syncRate();
    });

    setState(entry, 'idle');
    return entry;
  }

  var entries = [];

  /** One rate for the page, so the setting a student changed in chapter three
   *  is the setting they meet in chapter four. Applied to the next utterance
   *  rather than by restarting the current one: a restart would throw away the
   *  paragraph they were in the middle of, which is a worse outcome than a
   *  sentence at the old speed. */
  function syncRate() {
    if (player) player.playbackRate = rate;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].select.value !== String(rate)) entries[i].select.value = String(rate);
    }
  }

  /**
   * "Listen to the whole chapter", in a regional chapter's opener: plays every
   * narrated section of that chapter in order, so a student listening on a
   * phone does not have to find the next Listen button five times. The
   * renderer leaves an empty [data-listen-chapter] slot; nothing is built
   * where there is no slot, and each section keeps its own controls, which
   * show the state while the chapter plays.
   */
  function buildChapterButtons() {
    var slots = document.querySelectorAll('[data-listen-chapter]');
    for (var i = 0; i < slots.length; i++) {
      (function (slot) {
        var chapter = slot.closest('section') || document;
        var own = [];
        for (var j = 0; j < entries.length; j++) {
          if (chapter.contains(entries[j].section)) own.push(entries[j]);
        }
        if (!own.length) return;
        var name = slot.getAttribute('data-listen-chapter') || 'this chapter';
        var btn = el('button', 'bh-listen-btn bh-listen-chapter-btn');
        btn.type = 'button';
        btn.appendChild(document.createTextNode('Listen to the whole chapter'));
        btn.appendChild(hidden(': ' + name));
        btn.addEventListener('click', function () {
          chain = own.slice(1);
          own[0].section.scrollIntoView({ block: 'start' });
          start(own[0], true);
        });
        slot.appendChild(btn);
      })(slots[i]);
    }
  }

  function init() {
    var sections = document.querySelectorAll('[data-listenable]');
    for (var i = 0; i < sections.length; i++) {
      entries.push(buildControls(sections[i], i));
    }
    if (!entries.length) return;

    buildChapterButtons();

    /* Speech outlives the document in several browsers, so a student who clicks
       a chapter link mid-paragraph would otherwise be followed to the next page
       by a voice with no controls attached to it. pagehide rather than
       beforeunload: beforeunload disqualifies the page from the back/forward
       cache, and the cost of that is paid on every navigation by every student
       to solve a problem pagehide already solves. */
    window.addEventListener('pagehide', stop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
