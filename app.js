'use strict';

(() => {
  /* ========================================================================
     Constants & Configuration
     ======================================================================== */

  // SHA-256 digests verified via Web Crypto API (no plaintext credentials)
  const AUTH_USER_HASH = '587eb5a7b92beed5c67f5ef71af908038061e672134863fde45640349d2e62dc';
  const AUTH_PASS_HASH = '3142f5c7159112d048177b4955497f598ca2f23a051834a577980136a5b4a646';

  const STORAGE_KEY = 'formel_rebus_admin_coords_v1';
  const SESSION_AUTH_KEY = 'formel_rebus_admin_auth_v1';
  const GROUP_COUNT = 6;
  const TASKS_PER_RUN = 5;

  /* ========================================================================
     Task Bank (10 tasks)
     ======================================================================== */

  const TASK_BANK = [
    {
      id: 1,
      topic: 'Hastighet',
      title: 'Hastighet — Finn strekning',
      formulaHtml:
        '<var>v</var><span class="math-op">=</span>' +
        '<span class="math-frac"><span class="math-num"><var>s</var></span><span class="math-den"><var>t</var></span></span>',
      question:
        'En syklist holder en gjennomsnittsfart på 8 m/s i 45 sekunder. Hvor mange meter (s) sykler hun?',
      answer: 360,
      acceptedUnits: ['m', 'meter'],
      displayAnswer: '360 m',
      hint: 'Husk å snu formelen for å få strekning (s) alene: multipliser begge sider med tiden t.'
    },
    {
      id: 2,
      topic: 'Hastighet',
      title: 'Hastighet — Finn tid',
      formulaHtml:
        '<var>v</var><span class="math-op">=</span>' +
        '<span class="math-frac"><span class="math-num"><var>s</var></span><span class="math-den"><var>t</var></span></span>',
      question:
        'En bil kjører en strekning på 240 km med en gjennomsnittsfart på 80 km/t. Hvor mange timer (t) tar turen?',
      answer: 3,
      acceptedUnits: ['t', 'timer', 'time', 'h'],
      displayAnswer: '3 timer',
      hint: 'Snu formelen for å finne tiden (t): del strekningen (s) på farten (v).'
    },
    {
      id: 3,
      topic: 'Kinetisk energi',
      title: 'Kinetisk energi — Finn energi',
      formulaHtml:
        '<var>E</var><sub>k</sub><span class="math-op">=</span>' +
        '<span class="math-frac"><span class="math-num">1</span><span class="math-den">2</span></span>' +
        '<span class="math-op">&middot;</span><var>m</var><span class="math-op">&middot;</span><var>v</var><sup>2</sup>',
      question:
        'En fotball med masse 0,4 kg sparkes av gårde med en fart på 15 m/s. Hvor mange joule (J) er den kinetiske energien på?',
      answer: 45,
      acceptedUnits: ['j', 'joule'],
      displayAnswer: '45 J',
      hint: 'Husk regnerekkefølgen: kvadrer farten (v²) først, og gang deretter med 0,5 og massen (m).'
    },
    {
      id: 4,
      topic: 'Kinetisk energi',
      title: 'Kinetisk energi — Finn masse',
      formulaHtml:
        '<var>E</var><sub>k</sub><span class="math-op">=</span>' +
        '<span class="math-frac"><span class="math-num">1</span><span class="math-den">2</span></span>' +
        '<span class="math-op">&middot;</span><var>m</var><span class="math-op">&middot;</span><var>v</var><sup>2</sup>',
      question:
        'En gjenstand beveger seg med farten 10 m/s og har en kinetisk energi på 250 J. Hva er massen (m) til gjenstanden i kg?',
      answer: 5,
      acceptedUnits: ['kg', 'kilogram'],
      displayAnswer: '5 kg',
      hint: 'Snu formelen for å finne m: gang energien med 2, og del på farten opphøyd i andre (v²).'
    },
    {
      id: 5,
      topic: 'Kinetisk energi',
      title: 'Kinetisk energi — Finn fart',
      formulaHtml:
        '<var>E</var><sub>k</sub><span class="math-op">=</span>' +
        '<span class="math-frac"><span class="math-num">1</span><span class="math-den">2</span></span>' +
        '<span class="math-op">&middot;</span><var>m</var><span class="math-op">&middot;</span><var>v</var><sup>2</sup>',
      question:
        'En løper med masse 60 kg har en kinetisk energi på 1080 J. Hva er farten (v) til løperen i m/s?',
      answer: 6,
      acceptedUnits: ['m/s', 'ms'],
      displayAnswer: '6 m/s',
      hint: 'Snu formelen for å finne v² først (2 · Ek / m), og husk å ta kvadratroten til slutt!'
    },
    {
      id: 6,
      topic: 'Potensiell energi',
      title: 'Potensiell energi — Finn høyde',
      formulaHtml:
        '<var>E</var><sub>p</sub><span class="math-op">=</span>' +
        '<var>m</var><span class="math-op">&middot;</span><var>g</var><span class="math-op">&middot;</span><var>h</var>' +
        '<span class="formula-const">g = 9,81 m/s²</span>',
      question:
        'En sekk med masse 10 kg løftes rett opp slik at den får en potensiell energi på 490,5 J. Hvor mange meter (h) ble sekken løftet? (Bruk g = 9,81 m/s²).',
      answer: 5,
      acceptedUnits: ['m', 'meter'],
      displayAnswer: '5 m',
      hint: 'Snu formelen for å finne h: del den potensielle energien på (m · g). Husk å bruke g = 9,81.'
    },
    {
      id: 7,
      topic: 'Potensiell energi',
      title: 'Potensiell energi — Finn masse',
      formulaHtml:
        '<var>E</var><sub>p</sub><span class="math-op">=</span>' +
        '<var>m</var><span class="math-op">&middot;</span><var>g</var><span class="math-op">&middot;</span><var>h</var>' +
        '<span class="formula-const">g = 9,81 m/s²</span>',
      question:
        'En kasse står på en hylle 4 meter over gulvet og har en potensiell energi på 784,8 J. Hva er massen (m) til kassen i kg? (Bruk g = 9,81 m/s²).',
      answer: 20,
      acceptedUnits: ['kg', 'kilogram'],
      displayAnswer: '20 kg',
      hint: 'Snu formelen for å finne m: del den potensielle energien på (g · h). Bruk g = 9,81.'
    },
    {
      id: 8,
      topic: 'Volum av sylinder',
      title: 'Volum av sylinder — Finn høyde',
      formulaHtml:
        '<var>V</var><span class="math-op">=</span>' +
        '&pi;<span class="math-op">&middot;</span><var>r</var><sup>2</sup><span class="math-op">&middot;</span><var>h</var>' +
        '<span class="formula-const">&pi; &approx; 3,14</span>',
      question:
        'En sylindrisk vannbeholder har radius r = 2 m og et volum på 62,8 m³. Hvor høy (h) er beholderen i meter? (Bruk π = 3,14).',
      answer: 5,
      acceptedUnits: ['m', 'meter'],
      displayAnswer: '5 m',
      hint: 'Snu formelen for å finne h: del volumet på (π · r²). Husk å regne ut r² først og bruke π = 3,14.'
    },
    {
      id: 9,
      topic: 'Volum av sylinder',
      title: 'Volum av sylinder — Finn radius',
      formulaHtml:
        '<var>V</var><span class="math-op">=</span>' +
        '&pi;<span class="math-op">&middot;</span><var>r</var><sup>2</sup><span class="math-op">&middot;</span><var>h</var>' +
        '<span class="formula-const">&pi; &approx; 3,14</span>',
      question:
        'En sylinder har høyde h = 10 cm og et volum på 282,6 cm³. Hva er radiusen (r) i cm? (Bruk π = 3,14).',
      answer: 3,
      acceptedUnits: ['cm', 'centimeter'],
      displayAnswer: '3 cm',
      hint: 'Finn r² først ved å dele volumet på (π · h), og ta deretter kvadratroten for å finne radius r.'
    },
    {
      id: 10,
      topic: 'Volum av prisme',
      title: 'Volum av prisme — Finn bredde',
      formulaHtml:
        '<var>V</var><span class="math-op">=</span>' +
        '<var>l</var><span class="math-op">&middot;</span><var>b</var><span class="math-op">&middot;</span><var>h</var>',
      question:
        'Et rettvinklet prisme (en eske) har lengde l = 8 cm, høyde h = 5 cm og et totalt volum på 160 cm³. Hva er bredden (b) i cm?',
      answer: 4,
      acceptedUnits: ['cm', 'centimeter'],
      displayAnswer: '4 cm',
      hint: 'Snu formelen for å finne bredden (b): del volumet på produktet av lengde og høyde (l · h).'
    }
  ];

  /* ========================================================================
     Application State
     ======================================================================== */

  const state = {
    mission: null, // { group: number, startCoord: string, targetCoord: string }
    tasks: [],
    currentIndex: 0,
    currentSolved: false,
    wrongAttempts: 0,
    adminAuthenticated: false
  };

  /* ========================================================================
     DOM Helpers
     ======================================================================== */

  const $ = (id) => document.getElementById(id);

  const views = {
    landing: $('view-landing'),
    start: $('view-start'),
    quiz: $('view-quiz'),
    complete: $('view-complete'),
    adminLogin: $('view-admin-login'),
    adminPanel: $('view-admin-panel')
  };

  function showView(viewName) {
    Object.entries(views).forEach(([key, el]) => {
      if (el) el.hidden = key !== viewName;
    });

    const isStudentMission =
      state.mission && (viewName === 'start' || viewName === 'quiz' || viewName === 'complete');
    const badge = $('header-group-badge');
    if (badge) {
      badge.hidden = !isStudentMission;
      if (isStudentMission) {
        $('header-group-label').textContent = `Gruppe ${state.mission.group}`;
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ========================================================================
     Crypto, Encoding & Utility Functions
     ======================================================================== */

  async function sha256Hex(text) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('Web Crypto API er ikke tilgjengelig i denne nettleserkonteksten.');
    }
    const bytes = new TextEncoder().encode(text);
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  function encodePayload(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodePayload(encoded) {
    if (!encoded || typeof encoded !== 'string') return null;
    try {
      let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4 !== 0) {
        base64 += '=';
      }
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      const json = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed.s !== 'string' || typeof parsed.t !== 'string') {
        return null;
      }
      return {
        startCoord: parsed.s.trim(),
        targetCoord: parsed.t.trim()
      };
    } catch {
      return null;
    }
  }

  function buildGoogleMapsUrl(coord) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coord.trim())}`;
  }

  function getDefaultBaseUrl() {
    if (window.location.protocol === 'file:') {
      return window.location.href.split('?')[0].split('#')[0];
    }
    return `${window.location.origin}${window.location.pathname}`;
  }

  function shuffleAndPick(items, count) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
  }

  async function copyToClipboard(text, buttonEl) {
    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(ta);
    }

    if (copied && buttonEl) {
      const labelSpan = buttonEl.querySelector('span') || buttonEl;
      const original = labelSpan.textContent;
      labelSpan.textContent = 'Kopiert!';
      buttonEl.disabled = true;
      setTimeout(() => {
        labelSpan.textContent = original;
        buttonEl.disabled = false;
      }, 1800);
    }
  }

  /* ========================================================================
     Answer Validation
     ======================================================================== */

  function validateAnswer(rawInput, task) {
    const cleaned = rawInput.trim();
    if (!cleaned) {
      return { ok: false, reason: 'empty' };
    }

    // Normalize decimal comma to dot and collapse whitespace
    const normalized = cleaned.replace(/,/g, '.').replace(/\s+/g, ' ');
    const match = normalized.match(/^([+-]?\d+(?:\.\d+)?)\s*(.*)$/);
    if (!match) {
      return { ok: false, reason: 'not_a_number' };
    }

    const numericValue = Number.parseFloat(match[1]);
    if (!Number.isFinite(numericValue)) {
      return { ok: false, reason: 'not_a_number' };
    }

    const unitPart = match[2].trim().toLowerCase().replace(/\s+/g, '');
    const numberMatches = Math.abs(numericValue - task.answer) < 1e-6;

    if (!numberMatches) {
      return { ok: false, reason: 'wrong_number' };
    }

    if (unitPart === '') {
      return { ok: true };
    }

    const normalizedAccepted = task.acceptedUnits.map((u) => u.toLowerCase().replace(/\s+/g, ''));
    if (normalizedAccepted.includes(unitPart)) {
      return { ok: true };
    }

    return { ok: false, reason: 'wrong_unit' };
  }

  /* ========================================================================
     Student Flow
     ======================================================================== */

  function parseMissionFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const groupRaw = params.get('g');
    const dataRaw = params.get('d');

    if (!groupRaw && !dataRaw) {
      return { status: 'none' };
    }

    const groupNum = Number.parseInt(groupRaw || '', 10);
    if (!Number.isInteger(groupNum) || groupNum < 1 || groupNum > GROUP_COUNT) {
      return { status: 'invalid', message: 'Ugyldig gruppenummer i QR-koden. Skann QR-koden på nytt.' };
    }

    const decoded = decodePayload(dataRaw);
    if (!decoded || !decoded.startCoord || !decoded.targetCoord) {
      return { status: 'invalid', message: 'QR-koden mangler gyldige koordinater. Be læreren generere en ny QR-kode.' };
    }

    return {
      status: 'ok',
      mission: {
        group: groupNum,
        startCoord: decoded.startCoord,
        targetCoord: decoded.targetCoord
      }
    };
  }

  function renderStartScreen() {
    const m = state.mission;
    if (!m) return;

    $('start-group-title').textContent = `Gruppe ${m.group}`;
    $('start-coord-value').textContent = m.startCoord;
    $('btn-maps-start').href = buildGoogleMapsUrl(m.startCoord);

    showView('start');
  }

  function startQuizRun() {
    state.tasks = shuffleAndPick(TASK_BANK, TASKS_PER_RUN);
    state.currentIndex = 0;
    state.currentSolved = false;
    state.wrongAttempts = 0;
    renderCurrentTask();
    showView('quiz');
  }

  function renderCurrentTask() {
    const task = state.tasks[state.currentIndex];
    if (!task) return;

    const stepNum = state.currentIndex + 1;
    state.currentSolved = false;
    state.wrongAttempts = 0;

    $('quiz-progress-label').textContent = `Oppgave ${stepNum} av ${TASKS_PER_RUN}`;
    $('quiz-topic-label').textContent = task.topic;

    const segmentsContainer = $('quiz-progress-segments');
    segmentsContainer.setAttribute('aria-valuenow', String(stepNum));
    const segments = segmentsContainer.querySelectorAll('.segment');
    segments.forEach((seg, idx) => {
      seg.classList.remove('done', 'active');
      if (idx < state.currentIndex) {
        seg.classList.add('done');
      } else if (idx === state.currentIndex) {
        seg.classList.add('active');
      }
    });

    $('quiz-formula-display').innerHTML = task.formulaHtml;
    $('quiz-task-title').textContent = task.title;
    $('quiz-task-text').textContent = task.question;

    const input = $('quiz-answer-input');
    input.value = '';
    input.disabled = false;

    const checkBtn = $('btn-check-answer');
    checkBtn.disabled = false;

    const feedback = $('quiz-feedback');
    feedback.hidden = true;
    feedback.className = 'feedback-box';
    feedback.innerHTML = '';

    const nextWrap = $('quiz-next-wrap');
    nextWrap.hidden = true;

    const nextBtn = $('btn-next-task');
    const isLast = state.currentIndex === TASKS_PER_RUN - 1;
    nextBtn.innerHTML = isLast
      ? 'Lås opp målkoordinat <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>'
      : 'Neste oppgave <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

    setTimeout(() => input.focus(), 60);
  }

  function handleAnswerSubmit(event) {
    event.preventDefault();

    if (state.currentSolved) {
      advanceTask();
      return;
    }

    const task = state.tasks[state.currentIndex];
    const input = $('quiz-answer-input');
    const feedback = $('quiz-feedback');
    const result = validateAnswer(input.value, task);

    if (result.ok) {
      state.currentSolved = true;
      input.disabled = true;
      $('btn-check-answer').disabled = true;

      const segments = $('quiz-progress-segments').querySelectorAll('.segment');
      if (segments[state.currentIndex]) {
        segments[state.currentIndex].classList.remove('active');
        segments[state.currentIndex].classList.add('done');
      }

      const isLast = state.currentIndex === TASKS_PER_RUN - 1;
      feedback.className = 'feedback-box feedback-success';
      feedback.innerHTML = isLast
        ? `<strong>Riktig (${task.displayAnswer})!</strong> Alle 5 oppgavene er løst. Trykk under for å låse opp målkoordinatet.`
        : `<strong>Riktig (${task.displayAnswer})!</strong> Neste oppgave er låst opp.`;
      feedback.hidden = false;

      $('quiz-next-wrap').hidden = false;
      $('btn-next-task').focus();
      return;
    }

    state.wrongAttempts += 1;
    feedback.className = 'feedback-box feedback-error';

    if (result.reason === 'empty') {
      feedback.innerHTML = '<strong>Skriv inn et svar først.</strong> Oppgi et tallsvar (med eller uten enhet).';
    } else if (result.reason === 'not_a_number') {
      feedback.innerHTML = '<strong>Ugyldig format.</strong> Skriv et tall, eventuelt etterfulgt av enhet (f.eks. <code>45</code> eller <code>45 J</code>).';
    } else if (result.reason === 'wrong_unit') {
      feedback.innerHTML =
        '<strong>Tallet er riktig, men sjekk enheten!</strong> Prøv å skrive bare tallet, eller sjekk hvilken benevning oppgaven spør etter.';
    } else {
      feedback.innerHTML = `<strong>Ikke helt riktig — prøv igjen!</strong> ${task.hint}`;
    }

    feedback.hidden = false;
    input.classList.remove('shake');
    void input.offsetWidth;
    input.classList.add('shake');
    input.select();
  }

  function advanceTask() {
    if (state.currentIndex < TASKS_PER_RUN - 1) {
      state.currentIndex += 1;
      renderCurrentTask();
    } else {
      renderCompleteScreen();
    }
  }

  function renderCompleteScreen() {
    const m = state.mission;
    if (!m) return;

    $('complete-group-title').textContent = `Gruppe ${m.group} — Målkoordinat låst opp!`;
    $('target-coord-value').textContent = m.targetCoord;
    $('btn-maps-target').href = buildGoogleMapsUrl(m.targetCoord);

    showView('complete');
  }

  /* ========================================================================
     Admin Panel & QR Generation
     ======================================================================== */

  function isAdminHash() {
    return window.location.hash.toLowerCase() === '#admin';
  }

  function loadSavedAdminData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function saveAdminData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  function openAdminView() {
    const savedAuth = sessionStorage.getItem(SESSION_AUTH_KEY) === '1';
    state.adminAuthenticated = state.adminAuthenticated || savedAuth;

    if (!state.adminAuthenticated) {
      $('admin-login-error').hidden = true;
      $('admin-username').value = '';
      $('admin-password').value = '';
      showView('adminLogin');
      setTimeout(() => $('admin-username').focus(), 60);
      return;
    }

    populateAdminForm();
    showView('adminPanel');
  }

  async function handleAdminLogin(event) {
    event.preventDefault();
    const errorBox = $('admin-login-error');
    errorBox.hidden = true;

    const username = $('admin-username').value.trim().toLowerCase();
    const password = $('admin-password').value;

    if (!username || !password) {
      errorBox.textContent = 'Fyll inn både brukernavn og passord.';
      errorBox.hidden = false;
      return;
    }

    try {
      const [userDigest, passDigest] = await Promise.all([
        sha256Hex(username),
        sha256Hex(password)
      ]);

      if (userDigest === AUTH_USER_HASH && passDigest === AUTH_PASS_HASH) {
        state.adminAuthenticated = true;
        sessionStorage.setItem(SESSION_AUTH_KEY, '1');
        $('admin-password').value = '';
        populateAdminForm();
        showView('adminPanel');
      } else {
        errorBox.textContent = 'Feil brukernavn eller passord.';
        errorBox.hidden = false;
        $('admin-password').value = '';
        $('admin-password').focus();
      }
    } catch (err) {
      errorBox.textContent =
        err && err.message
          ? err.message
          : 'Kunne ikke verifisere innlogging. Sørg for at siden åpnes over HTTPS eller localhost.';
      errorBox.hidden = false;
    }
  }

  function populateAdminForm() {
    const saved = loadSavedAdminData();
    const baseUrlField = $('base-url-input');

    if (saved) {
      $('coord-start').value = saved.startCoord || '';
      baseUrlField.value = saved.baseUrl || getDefaultBaseUrl();
      for (let g = 1; g <= GROUP_COUNT; g += 1) {
        const input = $(`coord-g${g}`);
        if (input) input.value = (saved.targets && saved.targets[g - 1]) || '';
      }
      if (saved.startCoord && Array.isArray(saved.targets) && saved.targets.every((t) => t && t.trim())) {
        renderAllQrCodes(saved);
      }
    } else {
      baseUrlField.value = getDefaultBaseUrl();
    }
  }

  function handleAdminFormSubmit(event) {
    event.preventDefault();

    const errorBox = $('admin-form-error');
    const successBox = $('admin-form-success');
    errorBox.hidden = true;
    successBox.hidden = true;

    const startCoord = $('coord-start').value.trim();
    const baseUrl = $('base-url-input').value.trim().split('?')[0].split('#')[0];
    const targets = [];

    for (let g = 1; g <= GROUP_COUNT; g += 1) {
      targets.push($(`coord-g${g}`).value.trim());
    }

    if (!startCoord) {
      errorBox.textContent = 'Fyll inn et felles startkoordinat.';
      errorBox.hidden = false;
      $('coord-start').focus();
      return;
    }

    if (!baseUrl) {
      errorBox.textContent = 'Fyll inn en gyldig nettside-adresse (Base-URL).';
      errorBox.hidden = false;
      $('base-url-input').focus();
      return;
    }

    const missingIndex = targets.findIndex((t) => !t);
    if (missingIndex !== -1) {
      errorBox.textContent = `Fyll inn målkoordinat for Gruppe ${missingIndex + 1}.`;
      errorBox.hidden = false;
      $(`coord-g${missingIndex + 1}`).focus();
      return;
    }

    const data = { startCoord, baseUrl, targets };
    saveAdminData(data);
    renderAllQrCodes(data);

    successBox.textContent = 'Koordinatene er lagret lokalt og 6 unike QR-koder er generert.';
    successBox.hidden = false;
  }

  function generateQrCanvas(url, size = 512) {
    return new Promise((resolve, reject) => {
      if (typeof window.QRCode !== 'function') {
        reject(new Error('QR-biblioteket ble ikke lastet. Sjekk internettforbindelsen og last siden på nytt.'));
        return;
      }

      const temp = document.createElement('div');
      temp.style.position = 'fixed';
      temp.style.left = '-9999px';
      temp.style.top = '-9999px';
      document.body.appendChild(temp);

      try {
        // eslint-disable-next-line no-new
        new window.QRCode(temp, {
          text: url,
          width: size,
          height: size,
          colorDark: '#000000',
          colorLight: '#ffffff',
          correctLevel: window.QRCode.CorrectLevel.M
        });

        const canvas = temp.querySelector('canvas');
        if (canvas) {
          const dataUrl = canvas.toDataURL('image/png');
          document.body.removeChild(temp);
          resolve({ canvas, dataUrl });
          return;
        }

        const img = temp.querySelector('img');
        if (img && img.src) {
          const dataUrl = img.src;
          document.body.removeChild(temp);
          resolve({ canvas: null, dataUrl });
          return;
        }

        document.body.removeChild(temp);
        reject(new Error('Kunne ikke tegne QR-kode.'));
      } catch (err) {
        document.body.removeChild(temp);
        reject(err);
      }
    });
  }

  function buildDownloadablePng(qrImageSrc, groupNumber) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const width = 700;
        const height = 840;
        const out = document.createElement('canvas');
        out.width = width;
        out.height = height;
        const ctx = out.getContext('2d');

        // Crisp white card background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);

        // Subtle outer border
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, width - 36, height - 36);

        // Group heading
        ctx.fillStyle = '#0b0f14';
        ctx.font = 'bold 46px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`GRUPPE ${groupNumber}`, width / 2, 92);

        // Subtitle
        ctx.fillStyle = '#475569';
        ctx.font = '600 22px "Inter", sans-serif';
        ctx.fillText('Formel-rebusløp — Digitalt Escape Room', width / 2, 130);

        // QR Code
        const qrSize = 540;
        const qrX = (width - qrSize) / 2;
        const qrY = 165;
        ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

        // Footer instruction
        ctx.fillStyle = '#334155';
        ctx.font = '500 22px "Inter", sans-serif';
        ctx.fillText('Skann med mobilkamera for å starte oppdraget', width / 2, 765);

        resolve(out.toDataURL('image/png'));
      };
      img.onerror = () => reject(new Error('Kunne ikke lage PNG-fil.'));
      img.src = qrImageSrc;
    });
  }

  async function renderAllQrCodes(data) {
    const grid = $('qr-grid');
    const section = $('qr-output-section');
    const printBtn = $('btn-print-all');
    const errorBox = $('admin-form-error');

    grid.innerHTML = '';

    for (let g = 1; g <= GROUP_COUNT; g += 1) {
      const payload = encodePayload({
        s: data.startCoord,
        t: data.targets[g - 1]
      });
      const groupUrl = `${data.baseUrl}?g=${g}&d=${payload}`;

      try {
        const { dataUrl } = await generateQrCanvas(groupUrl, 512);
        const downloadablePng = await buildDownloadablePng(dataUrl, g);

        const card = document.createElement('article');
        card.className = 'qr-card';
        card.innerHTML = `
          <div class="qr-card-header">
            <span class="qr-card-title">Gruppe ${g}</span>
            <span class="qr-card-sub">QR #${g}</span>
          </div>
          <div class="qr-canvas-frame">
            <img src="${dataUrl}" alt="QR-kode for Gruppe ${g}">
          </div>
          <p class="qr-print-caption">Formel-rebusløp &middot; Skann for å starte oppdraget</p>
          <div class="qr-url-box" title="${groupUrl}">${groupUrl}</div>
          <div class="qr-card-actions">
            <a class="btn btn-primary btn-sm" href="${downloadablePng}" download="gruppe-${g}-qr.png">
              Last ned PNG
            </a>
            <a class="btn btn-secondary btn-sm" href="${groupUrl}" target="_blank" rel="noopener noreferrer" title="Test lenke for Gruppe ${g}">
              Test
            </a>
          </div>
        `;
        grid.appendChild(card);
      } catch (err) {
        errorBox.textContent = err && err.message ? err.message : 'Feil under generering av QR-kode.';
        errorBox.hidden = false;
        return;
      }
    }

    section.hidden = false;
    printBtn.hidden = false;
  }

  /* ========================================================================
     Routing & Initialization
     ======================================================================== */

  function route() {
    if (isAdminHash()) {
      openAdminView();
      return;
    }

    const parsed = parseMissionFromUrl();
    const landingError = $('landing-error');
    landingError.hidden = true;

    if (parsed.status === 'ok') {
      state.mission = parsed.mission;
      renderStartScreen();
    } else if (parsed.status === 'invalid') {
      state.mission = null;
      landingError.textContent = parsed.message;
      landingError.hidden = false;
      showView('landing');
    } else {
      state.mission = null;
      showView('landing');
    }
  }

  function exitAdminToStudent() {
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    route();
  }

  function bindEvents() {
    // Student Start Screen
    $('btn-copy-start').addEventListener('click', (e) => {
      if (state.mission) {
        copyToClipboard(state.mission.startCoord, e.currentTarget);
      }
    });

    $('btn-start-mission').addEventListener('click', startQuizRun);

    // Quiz Screen
    $('quiz-form').addEventListener('submit', handleAnswerSubmit);
    $('btn-next-task').addEventListener('click', advanceTask);

    // Mission Complete Screen
    $('btn-copy-target').addEventListener('click', (e) => {
      if (state.mission) {
        copyToClipboard(state.mission.targetCoord, e.currentTarget);
      }
    });

    $('btn-restart-mission').addEventListener('click', startQuizRun);

    // Brand link: return to start screen if in mission, otherwise landing
    $('brand-link').addEventListener('click', (e) => {
      if (isAdminHash()) {
        e.preventDefault();
        exitAdminToStudent();
      } else if (state.mission) {
        e.preventDefault();
        renderStartScreen();
      }
    });

    // Admin Login & Panel
    $('admin-login-form').addEventListener('submit', handleAdminLogin);
    $('btn-back-from-login').addEventListener('click', exitAdminToStudent);
    $('btn-admin-back').addEventListener('click', exitAdminToStudent);

    $('btn-admin-logout').addEventListener('click', () => {
      state.adminAuthenticated = false;
      sessionStorage.removeItem(SESSION_AUTH_KEY);
      openAdminView();
    });

    $('admin-coords-form').addEventListener('submit', handleAdminFormSubmit);

    $('btn-print-all').addEventListener('click', () => {
      window.print();
    });

    window.addEventListener('hashchange', route);
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    route();
  });
})();
