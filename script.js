/* No frameworks, no tracking, no imaginary live server count. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const editions = {
    java: {
      name: 'Java',
      address: 'zeroends.aternos.me:47457',
      note: 'Tambahkan alamat lengkap, termasuk :47457, ke daftar server Java-mu.',
      intro: 'Buka Minecraft Java Edition, lalu ikuti langkah berikut.',
      steps: ['Buka menu Multiplayer.', 'Pilih Add Server atau Tambah Server.', 'Isi nama ZERO ENDS dan alamat zeroends.aternos.me:47457.', 'Simpan, pilih server, lalu klik Join Server.']
    },
    bedrock: {
      name: 'Bedrock',
      address: 'zeroends.aternos.me',
      note: 'Isi alamat dan port 19132 di kolom terpisah. Jangan pakai port Java.',
      intro: 'Di Minecraft Bedrock yang mendukung penambahan server, ikuti langkah berikut.',
      steps: ['Pilih Play / Main, lalu buka tab Servers / Server.', 'Pilih Add Server atau Tambah Server. Ketersediaan menu ini bergantung pada perangkat.', 'Isi nama ZERO ENDS, alamat zeroends.aternos.me, dan port 19132.', 'Simpan dan pilih server untuk bergabung. Jika perangkatmu tidak punya menu Add Server, tanyakan panduan ke admin.']
    }
  };
  let activeEdition = 'java';
  let toastTimer;

  // Mobile navigation still remains usable if JavaScript is unavailable.
  const menuToggle = $('.menu-toggle');
  const nav = $('#site-nav');
  menuToggle.hidden = false;
  const closeMenu = (restoreFocus = false) => {
    menuToggle.setAttribute('aria-expanded', 'false');
    $('.sr-only', menuToggle).textContent = 'Buka menu navigasi';
    nav.classList.remove('is-open');
    if (restoreFocus) menuToggle.focus();
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    $('.sr-only', menuToggle).textContent = isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi';
    nav.classList.toggle('is-open', !isOpen);
  });
  $$('a', nav).forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  window.matchMedia('(min-width: 651px)').addEventListener('change', () => closeMenu());

  function showToast(message, isError = false) {
    clearTimeout(toastTimer);
    const toast = $('#toast');
    // Place feedback in the modal's top layer while it is open.
    const toastHost = $('#join-dialog').open ? $('#join-dialog') : document.body;
    toastHost.append(toast);
    $('#toast-message').textContent = message;
    toast.classList.toggle('is-error', isError);
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
  }

  // Clipboard API for HTTPS/localhost; selection-based fallback for local files/HTTP.
  async function copyText(text) {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch { /* Browser permission may be denied: try the local fallback. */ }
    }
    const previousFocus = document.activeElement;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.setAttribute('aria-label', 'Teks untuk disalin');
    Object.assign(textarea.style, { position: 'fixed', top: '0', left: '-9999px', opacity: '0' });
    // A modal dialog makes the rest of the document inert; keep its fallback inside.
    const host = $('#join-dialog').open ? $('#join-dialog') : document.body;
    host.append(textarea);
    let success = false;
    try {
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      success = document.execCommand('copy');
    } finally {
      textarea.remove();
      previousFocus?.focus({ preventScroll: true });
    }
    if (!success) throw new Error('Clipboard not available');
  }

  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-copy]');
    if (!button || button.disabled) return;
    const text = button.dataset.copy;
    button.disabled = true;
    try {
      await copyText(text);
      showToast(`Tersalin: ${text}`);
    } catch {
      showToast(`Belum bisa menyalin otomatis. Salin manual: ${text}`, true);
    } finally {
      button.disabled = false;
    }
  });

  // Native buttons with pressed states keep filtering keyboard-accessible.
  const featureCards = $$('.feature-card');
  $$('.filter-button').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      $$('.filter-button').forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let count = 0;
      featureCards.forEach(card => {
        const visible = filter === 'all' || card.dataset.category === filter;
        card.hidden = !visible;
        if (visible) count += 1;
      });
      $('#filter-status').textContent = `${count} fitur ditampilkan.`;
    });
  });

  function updateGuide() {
    const edition = editions[activeEdition];
    $('#dialog-title').textContent = `MASUK VIA ${edition.name.toUpperCase()}.`;
    $('#dialog-intro').textContent = edition.intro;
    const steps = edition.steps.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    });
    $('#dialog-steps').replaceChildren(...steps);
    $('#dialog-copy').dataset.copy = edition.address;
    $('#dialog-copy').setAttribute('aria-label', `Salin alamat server ${edition.name}`);
  }

  $$('.edition-tab').forEach(button => {
    button.addEventListener('click', () => {
      activeEdition = button.dataset.edition;
      const edition = editions[activeEdition];
      $$('.edition-tab').forEach(tab => {
        const active = tab === button;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', String(active));
      });
      $('#server-address').textContent = edition.address;
      $('#address-label').textContent = activeEdition === 'java' ? 'SERVER ADDRESS / IP + PORT' : 'SERVER ADDRESS / IP';
      $('#copy-address').dataset.copy = edition.address;
      $('#copy-address').setAttribute('aria-label', `Salin alamat server ${edition.name}`);
      $('#bedrock-port').hidden = activeEdition !== 'bedrock';
      $('#edition-note').textContent = edition.note;
      updateGuide();
    });
  });

  const dialog = $('#join-dialog');
  $$('[data-open-guide]').forEach(button => {
    button.addEventListener('click', () => {
      updateGuide();
      if (typeof dialog.showModal !== 'function') {
        showToast('Buka Minecraft → Tambah Server, lalu isi alamat sesuai edisimu.');
        return;
      }
      dialog.showModal();
      document.body.classList.add('modal-open');
    });
  });
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    document.body.append($('#toast'));
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  // A subtle current-section indicator, without altering browser history.
  if ('IntersectionObserver' in window) {
    const navLinks = $$('a', nav);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const id = visible[0].target.id;
      navLinks.forEach(link => {
        const current = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-current', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-90px 0px -45% 0px', threshold: [0, 0.15, 0.5] });
    ['tentang', 'fitur', 'panduan', 'komunitas'].forEach(id => observer.observe(document.getElementById(id)));
  }
  $('#year').textContent = new Date().getFullYear();
})();
