// Manual test session tracker, injected with Playwright addInitScript.
// Events and the current turn live in sessionStorage, so they survive reloads (per tab and origin).
(() => {
  if (window.top !== window || window.__tt) return;

  const EVENTS = '__tt_events';
  const TURN = '__tt_turn';
  // Alerts, toasts and coloured status texts (errors are not always marked with a role)
  const MESSAGE_SELECTOR = '[role="alert"], [role="status"], [data-sonner-toast], [class*="text-red"], [class*="text-green"]';
  const SECRET_PARAM = /([?&#](?:token|code|key|secret|password)=)[^&#\s"']+/gi;

  const read = () => JSON.parse(sessionStorage.getItem(EVENTS) || '[]');
  const turn = () => sessionStorage.getItem(TURN) || 'setup';
  const clip = (text, max = 120) => (text || '').replace(/\s+/g, ' ').trim().slice(0, max);
  const mask = value => (typeof value === 'string' ? value.replace(SECRET_PARAM, '$1***') : value);

  function log(type, data = {}) {
    const events = read();
    const last = events[events.length - 1];
    const safe = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, mask(value)]));
    const time = new Date().toLocaleTimeString('pl-PL');
    // Merge consecutive typing into one event
    if (type === 'input' && last && last.type === 'input' && last.selector === safe.selector && last.turn === turn()) {
      Object.assign(last, safe, { time });
    } else {
      const seq = last ? last.seq + 1 : 1;
      events.push({ seq, time, turn: turn(), type, path: mask(location.pathname + location.search), ...safe });
    }
    sessionStorage.setItem(EVENTS, JSON.stringify(events.slice(-1000)));
  }

  function selectorOf(element) {
    const parts = [];
    for (let node = element; node && node.nodeType === 1 && node !== document.body; node = node.parentElement) {
      if (node.id) { parts.unshift('#' + CSS.escape(node.id)); break; }
      let part = node.tagName.toLowerCase();
      const siblings = node.parentElement ? [...node.parentElement.children].filter(c => c.tagName === node.tagName) : [];
      if (siblings.length > 1) part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
      parts.unshift(part);
    }
    return parts.join(' > ');
  }

  // Name of the card or list row that contains the element (from its heading or image)
  function contextOf(element) {
    for (let node = element.parentElement, depth = 0; node && depth < 5; node = node.parentElement, depth++) {
      const names = new Set([...node.querySelectorAll('h3, img[alt]')].map(n => clip(n.alt || n.textContent)));
      if (names.size === 1) return [...names][0];
      if (names.size > 1) break;
    }
    return undefined;
  }

  function describe(element) {
    const label = element.getAttribute('aria-label')
      || element.labels?.[0]?.textContent
      || (['INPUT', 'SELECT', 'TEXTAREA'].includes(element.tagName) ? element.placeholder : element.innerText)
      || element.getAttribute('alt')
      || element.getAttribute('name');
    let value;
    if (element.type === 'password') value = '***';
    else if (element.type === 'checkbox' || element.type === 'radio') value = element.checked;
    else if (element.tagName === 'SELECT') value = element.options[element.selectedIndex]?.text;
    else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') value = element.value;
    return {
      tag: element.tagName.toLowerCase(),
      label: clip(label, 80),
      value,
      disabled: element.matches(':disabled, [aria-disabled="true"]') || undefined,
      id: element.id || undefined,
      classes: clip(element.getAttribute('class'), 80) || undefined,
      selector: selectorOf(element),
      context: contextOf(element),
    };
  }

  const interactive = target => target.closest('button, a, input, select, textarea, label, [role="button"], [role="checkbox"], [role="radio"]') || target;

  document.addEventListener('click', e => log('click', { ...describe(interactive(e.target)), href: e.target.closest('a')?.getAttribute('href') || undefined }), true);
  // Disabled controls do not emit click events
  document.addEventListener('pointerup', e => {
    const disabled = e.target.closest?.(':disabled');
    if (disabled) log('click-disabled', describe(disabled));
  }, true);
  document.addEventListener('input', e => log('input', describe(e.target)), true);
  document.addEventListener('change', e => log('change', describe(e.target)), true);
  document.addEventListener('submit', e => log('submit', { selector: selectorOf(e.target) }), true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === 'Escape') log('key', { key: e.key, selector: selectorOf(e.target) });
  }, true);

  let currentUrl = location.href;
  const onUrlChange = how => {
    if (location.href === currentUrl) return;
    currentUrl = location.href;
    log('url', { how });
  };
  for (const method of ['pushState', 'replaceState']) {
    const original = history[method].bind(history);
    history[method] = (...args) => { original(...args); onUrlChange(method); };
  }
  window.addEventListener('popstate', () => onUrlChange('popstate'));

  log('page-load', { how: performance.getEntriesByType('navigation')[0]?.type });

  function paintBadge() {
    let badge = document.getElementById('__tt_badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = '__tt_badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.style.cssText = 'position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:2147483647;pointer-events:none;padding:4px 12px;border-radius:999px;font:600 12px sans-serif;color:#fff;';
      document.documentElement.appendChild(badge);
    }
    const current = turn();
    badge.style.background = current === 'user' ? '#15803d' : current === 'claude' ? '#c2410c' : '#475569';
    badge.textContent = current === 'user' ? '● REC · Twoja tura' : current === 'claude' ? '● REC · Tura Claude' : '● REC · przygotowanie';
  }

  window.addEventListener('load', () => {
    // Wait for hydration before touching the DOM
    setTimeout(() => {
      paintBadge();
      const messages = new WeakMap();
      new MutationObserver(mutations => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (node.nodeType !== 1 || !node.matches(MESSAGE_SELECTOR)) continue;
            const text = clip(node.textContent, 200);
            if (!text) continue;
            messages.set(node, { text, shownAt: performance.now() });
            log('message-shown', { text, context: contextOf(node) });
          }
          for (const node of mutation.removedNodes) {
            const message = messages.get(node);
            if (message) log('message-hidden', { text: message.text, visibleMs: Math.round(performance.now() - message.shownAt) });
          }
        }
      }).observe(document.body, { childList: true, subtree: true });
    }, 500);
  });

  window.__tt = {
    setTurn(next) {
      sessionStorage.setItem(TURN, next);
      log('turn');
      paintBadge();
    },
    // Events newer than the given sequence number
    since: (seq = 0) => read().filter(event => event.seq > seq),
    lastSeq: () => read().at(-1)?.seq ?? 0,
    // Removes only the tracker's own keys, the application may use sessionStorage too
    reset() {
      sessionStorage.removeItem(EVENTS);
      sessionStorage.removeItem(TURN);
    },
  };
})();
