/* Komentar pengunjung: Supabase jika sudah diisi di guestbook-config.js, kalau belum localStorage. */
(() => {
  const $ = (id) => document.getElementById(id);
  const count = $('visitorCount');
  if (count) count.textContent = '—';

  const form = $('guestbookForm'), list = $('approvedComments'), feedback = $('guestbookFeedback');
  if (!form || !list || !feedback) return;
  const button = form.querySelector('[type="submit"]');
  const cfg = window.GUESTBOOK_CONFIG || {url: 'https://uygzpsacjyerdstcsqwb.supabase.co',
  key: 'sb_publishable_F20rRIOAM_vHaHptWvaDHw_xm_I5Cze'};
  const online = Boolean(cfg.url && cfg.key);
  const STORE = 'whyu-guestbook';
  let comments = [];

  const say = (text) => { feedback.textContent = text; };

  async function api(query, options = {}) {
    const headers = { apikey: cfg.key, 'Content-Type': 'application/json', ...options.headers };
    if (cfg.key.startsWith('eyJ')) headers.Authorization = `Bearer ${cfg.key}`;
    const res = await fetch(`${cfg.url.replace(/\/+$/, '')}/rest/v1/comments${query}`, { ...options, headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  function readLocal() {
    try {
      const data = JSON.parse(localStorage.getItem(STORE));
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }

  function item(c) {
    const el = document.createElement('div');
    el.className = 'guestbook-comment';
    const head = document.createElement('div');
    head.className = 'guestbook-comment-head';
    const name = document.createElement('b');
    name.textContent = c.name;              // textContent: isi komentar tidak pernah dibaca sebagai HTML
    const time = document.createElement('time');
    const date = new Date(c.created_at);
    if (!Number.isNaN(date.getTime())) {
      time.dateTime = date.toISOString();
      time.textContent = date.toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    }
    const text = document.createElement('p');
    text.textContent = c.message;
    head.append(name, time);
    el.append(head, text);
    return el;
  }

  const emptyState = list.querySelector('.guestbook-empty');
  function render() {
    list.replaceChildren(...(comments.length ? comments.map(item) : [emptyState]));
  }

  async function load() {
    if (!online) { comments = readLocal(); render(); return; }
    try {
      comments = await api('?select=name,message,created_at&order=created_at.desc&limit=50');
      render();
    } catch (e) {
      say('komentar belum bisa dimuat. coba muat ulang halaman ya.');
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = $('guestName').value.trim(), message = $('guestMessage').value.trim();
    if (!name || !message) { say('nama dan pesannya diisi dulu ya.'); return; }
    button.disabled = true;
    say('mengirim...');
    try {
      let saved = { name, message, created_at: new Date().toISOString() };
      if (online) {
        [saved] = await api('?select=name,message,created_at', {
          method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ name, message })
        });
      }
      await loading;
      comments = [saved, ...comments].slice(0, 50);
      if (!online) localStorage.setItem(STORE, JSON.stringify(comments));
      render();
      list.scrollTop = 0;
      $('guestMessage').value = '';
      say('komentar terkirim ♡');
    } catch (e) {
      say('gagal mengirim. pesanmu belum hilang, coba lagi ya.');
    } finally {
      button.disabled = false;
    }
  });

  say(online ? '' : 'mode percobaan: komentar hanya tersimpan di perangkat ini.');
  const loading = load();
})();
