/* =========================================================
   ByteFix – interaktivnost strani
   (drsnik akcij, košarica, prijava, filtri trgovine,
    naročilo servisa in sledenje popravilu)
   ========================================================= */
'use strict';

(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const eur = (n) => n.toLocaleString('sl-SI', { style: 'currency', currency: 'EUR' });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* shranjevanje ni na voljo */ }
    },
  };
  const ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const CAT_ICON = { cpu: 'cpu', gpu: 'gpu', ram: 'ram', ssd: 'ssd', psu: 'psu', mb: 'motherboard' };

  /* ---------- Skupni elementi: košarica, prijava, obvestilo ---------- */
  document.body.insertAdjacentHTML('beforeend', `
    <div class="drawer-backdrop" data-close-cart></div>
    <aside class="cart-drawer" aria-label="Košarica" aria-hidden="true">
      <div class="drawer-head">
        <h3>Košarica</h3>
        <button class="icon-btn" data-close-cart aria-label="Zapri košarico">${ICON_CLOSE}</button>
      </div>
      <ul class="cart-items"></ul>
      <div class="cart-empty"><p>Košarica je prazna.</p><a href="trgovina.html">Oglejte si ponudbo →</a></div>
      <div class="drawer-foot">
        <div class="field">
          <label for="cart-delivery">Način prevzema</label>
          <select id="cart-delivery">
            <option value="dostava">Dostava na dom (brezplačno nad 100 €)</option>
            <option value="prevzem">Osebni prevzem v trgovini</option>
          </select>
        </div>
        <div class="field">
          <label for="cart-payment">Način plačila</label>
          <select id="cart-payment">
            <option>Plačilna kartica</option>
            <option>Plačilo po povzetju</option>
            <option>Predračun (UPN nalog)</option>
          </select>
        </div>
        <div class="cart-lines">
          <div><span>Izdelki</span><span class="cart-subtotal">0,00 €</span></div>
          <div><span>Dostava</span><span class="cart-shipping">0,00 €</span></div>
          <div class="total"><span>Skupaj</span><span class="cart-sum">0,00 €</span></div>
        </div>
        <button class="btn btn-primary btn-block cart-checkout">Oddaj naročilo</button>
      </div>
    </aside>

    <dialog class="modal" id="login-modal" aria-labelledby="login-title">
      <form method="dialog"><button class="icon-btn modal-x" aria-label="Zapri">${ICON_CLOSE}</button></form>
      <div class="modal-head">
        <img src="img/logo.svg" alt="">
        <h3 id="login-title">Dobrodošli v ByteFix</h3>
        <p>Prijavite se za pregled naročil in popravil.</p>
      </div>
      <div class="tabs" role="tablist">
        <button type="button" role="tab" aria-selected="true" data-tab="login">Prijava</button>
        <button type="button" role="tab" aria-selected="false" data-tab="register">Registracija</button>
      </div>
      <form class="auth-form" data-form="login">
        <div class="field"><label for="l-email">E-pošta</label><input type="email" id="l-email" name="email" autocomplete="email" required></div>
        <div class="field"><label for="l-pass">Geslo</label><input type="password" id="l-pass" name="geslo" autocomplete="current-password" required></div>
        <div class="row"><label class="check"><input type="checkbox"> Zapomni si me</label><a href="#">Pozabljeno geslo?</a></div>
        <button type="submit" class="btn btn-primary btn-block">Prijava</button>
      </form>
      <form class="auth-form" data-form="register" hidden>
        <div class="field"><label for="r-ime">Ime in priimek</label><input type="text" id="r-ime" name="ime" autocomplete="name" required></div>
        <div class="field"><label for="r-email">E-pošta</label><input type="email" id="r-email" name="email" autocomplete="email" required></div>
        <div class="field"><label for="r-pass">Geslo</label><input type="password" id="r-pass" name="geslo" autocomplete="new-password" minlength="8" required><p class="hint">Vsaj 8 znakov.</p></div>
        <button type="submit" class="btn btn-primary btn-block">Ustvari račun</button>
      </form>
    </dialog>

    <div class="toast" role="status" aria-live="polite"></div>
  `);

  /* Obvestilo */
  const toastEl = $('.toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  /* ---------- Navigacija (mobilni meni, iskanje) ---------- */
  const navToggle = $('.nav-toggle');
  const nav = $('#main-nav');
  navToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });

  const shopFilters = $('#filters');
  $$('.site-header .search').forEach((form) => {
    const btn = $('.search-toggle', form);
    const input = $('input', form);
    btn.addEventListener('click', () => {
      if (form.classList.contains('open') && input.value.trim()) {
        form.requestSubmit();
        return;
      }
      form.classList.toggle('open');
      if (form.classList.contains('open')) input.focus();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { form.classList.remove('open'); btn.focus(); }
    });
    // Na strani trgovine iskanje takoj filtrira izdelke
    form.addEventListener('submit', (e) => {
      if (!shopFilters) return;
      e.preventDefault();
      shopFilters.elements.q.value = input.value;
      shopFilters.dispatchEvent(new Event('input'));
      $('#product-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- Košarica ---------- */
  let cart = store.get('bytefix-kosarica', []);
  const countEls = $$('.cart-count');
  const itemsEl = $('.cart-items');

  function saveCart() {
    store.set('bytefix-kosarica', cart);
    renderCart();
  }

  function renderCart() {
    const qty = cart.reduce((s, i) => s + i.qty, 0);
    countEls.forEach((el) => { el.textContent = qty; el.dataset.count = qty; });

    const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0);
    const pickup = $('#cart-delivery').value === 'prevzem';
    const shipping = cart.length && !pickup && subtotal < 100 ? 4.9 : 0;
    $('.cart-subtotal').textContent = eur(subtotal);
    $('.cart-shipping').textContent = shipping ? eur(shipping) : 'brezplačno';
    $('.cart-sum').textContent = eur(subtotal + shipping);

    $('.cart-empty').hidden = cart.length > 0;
    $('.drawer-foot').hidden = cart.length === 0;
    itemsEl.innerHTML = cart.map((i) => `
      <li class="cart-item" data-id="${esc(i.id)}">
        <div class="tile tile--${esc(i.cat)}"><img src="img/${CAT_ICON[i.cat] || 'cpu'}.svg" alt=""></div>
        <div>
          <h4>${esc(i.name)}</h4>
          <div class="qty">
            <button type="button" data-qty="-1" aria-label="Zmanjšaj količino">−</button>
            <span>${i.qty}</span>
            <button type="button" data-qty="1" aria-label="Povečaj količino">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <strong>${eur(i.qty * i.price)}</strong>
          <button type="button" data-remove>Odstrani</button>
        </div>
      </li>`).join('');
  }

  function openCart() {
    document.body.classList.add('cart-open');
    $('.cart-drawer').setAttribute('aria-hidden', 'false');
  }
  function closeCart() {
    document.body.classList.remove('cart-open');
    $('.cart-drawer').setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const { id, name, price, cat } = add.dataset;
      const found = cart.find((i) => i.id === id);
      if (found) found.qty += 1;
      else cart.push({ id, name, price: parseFloat(price), cat, qty: 1 });
      saveCart();
      $$('.cart-btn').forEach((b) => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
      toast(`${name} je v košarici.`);
      return;
    }
    if (e.target.closest('[data-open-cart]')) { openCart(); return; }
    if (e.target.closest('[data-close-cart]')) { closeCart(); return; }

    const item = e.target.closest('.cart-item');
    if (item) {
      const entry = cart.find((i) => i.id === item.dataset.id);
      const qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn && entry) {
        entry.qty += Number(qtyBtn.dataset.qty);
        if (entry.qty < 1) cart = cart.filter((i) => i !== entry);
        saveCart();
      } else if (e.target.closest('[data-remove]')) {
        cart = cart.filter((i) => i !== entry);
        saveCart();
      }
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCart(); });
  $('#cart-delivery').addEventListener('change', renderCart);

  $('.cart-checkout').addEventListener('click', () => {
    if (!cart.length) return;
    const nr = 'N-' + Math.floor(100000 + Math.random() * 900000);
    cart = [];
    saveCart();
    closeCart();
    toast(`Hvala! Naročilo ${nr} je oddano. Potrditev boste prejeli po e-pošti.`);
  });

  renderCart();

  /* ---------- Prijava in registracija ---------- */
  const modal = $('#login-modal');
  const loginBtns = $$('[data-open-login]');

  function renderUser() {
    const user = store.get('bytefix-uporabnik', null);
    loginBtns.forEach((btn) => {
      $('span', btn).textContent = user ? user.ime : 'Prijava';
      btn.title = user ? 'Odjava' : '';
    });
  }

  loginBtns.forEach((btn) => btn.addEventListener('click', () => {
    if (store.get('bytefix-uporabnik', null)) {
      if (confirm('Se želite odjaviti?')) {
        localStorage.removeItem('bytefix-uporabnik');
        renderUser();
        toast('Uspešno ste se odjavili.');
      }
      return;
    }
    modal.showModal();
  }));

  $$('.tabs [data-tab]', modal).forEach((tab) => tab.addEventListener('click', () => {
    $$('.tabs [data-tab]', modal).forEach((t) => t.setAttribute('aria-selected', t === tab));
    $$('.auth-form', modal).forEach((f) => { f.hidden = f.dataset.form !== tab.dataset.tab; });
  }));

  $$('.auth-form', modal).forEach((form) => form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.elements.email.value.trim();
    const ime = form.elements.ime ? form.elements.ime.value.trim().split(' ')[0] : email.split('@')[0];
    store.set('bytefix-uporabnik', { ime, email }); // gesla ne shranjujemo
    form.reset();
    modal.close();
    renderUser();
    toast(form.dataset.form === 'register' ? `Račun je ustvarjen. Dobrodošli, ${ime}!` : `Pozdravljeni, ${ime}!`);
  }));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  renderUser();

  /* ---------- Drsnik z akcijami (Domov) ---------- */
  const carousel = $('.carousel');
  if (carousel) {
    const slides = $$('.slide', carousel);
    const dotsWrap = $('.carousel-dots');
    const n = slides.length;
    const POS = { 0: 'is-active', '-1': 'is-prev', 1: 'is-next', '-2': 'is-prev2', 2: 'is-next2' };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let timer;

    const dots = slides.map((s, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Akcija ${i + 1}: ${$('h2', s).textContent}`);
      dot.addEventListener('click', () => go(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    function render() {
      slides.forEach((slide, i) => {
        let d = (i - current + n) % n;
        if (d > n / 2) d -= n;
        slide.classList.remove(...Object.values(POS));
        if (POS[d]) slide.classList.add(POS[d]);
        slide.setAttribute('aria-hidden', d !== 0);
        $$('a, button', slide).forEach((el) => { el.tabIndex = d === 0 ? 0 : -1; });
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-current', i === current));
    }

    function go(i) {
      current = (i + n) % n;
      render();
      restart();
    }
    function restart() {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(() => go(current + 1), 6000);
    }

    $('.carousel-btn.prev', carousel).addEventListener('click', () => go(current - 1));
    $('.carousel-btn.next', carousel).addEventListener('click', () => go(current + 1));

    // klik na stransko prosojnico jo premakne v središče
    slides.forEach((slide, i) => slide.addEventListener('click', (e) => {
      if (i !== current) { e.preventDefault(); go(i); }
    }));

    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', restart);
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') go(current - 1);
      if (e.key === 'ArrowRight') go(current + 1);
    });

    // poteg s prstom na zaslonih na dotik
    let startX = null;
    carousel.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    carousel.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
      startX = null;
    });

    render();
    restart();
  }

  /* ---------- Trgovina: filtri in razvrščanje ---------- */
  const grid = $('#product-grid');
  if (grid && shopFilters) {
    const cards = $$('.product', grid);
    cards.forEach((c, i) => { c.dataset.order = i; });
    const priceInput = $('#f-price');
    const priceOut = $('#f-price-out');
    const sortSelect = $('#sort');
    const countEl = $('#result-count');
    const emptyEl = $('#empty-state');
    const chips = $$('#cat-chips [data-chip]');
    const checked = (name) => $$(`[name="${name}"]:checked`, shopFilters).map((el) => el.value);

    // parametri iz naslova (npr. trgovina.html?kat=gpu ali ?q=ryzen)
    const params = new URLSearchParams(location.search);
    if (params.get('q')) {
      shopFilters.elements.q.value = params.get('q');
      $$('.site-header .search input').forEach((i) => { i.value = params.get('q'); });
    }
    const katParam = params.get('kat');
    $$('[name="kat"]', shopFilters).forEach((cb) => { if (cb.value === katParam) cb.checked = true; });

    const plural = (n) => {
      const m = n % 100;
      if (m === 1) return ['Prikazan', 'izdelek'];
      if (m === 2) return ['Prikazana', 'izdelka'];
      if (m === 3 || m === 4) return ['Prikazani', 'izdelki'];
      return ['Prikazanih', 'izdelkov'];
    };

    function apply() {
      const q = shopFilters.elements.q.value.trim().toLowerCase();
      const kats = checked('kat');
      const brands = checked('brand');
      const tiers = checked('tier');
      const maxPrice = Number(priceInput.value);
      const onlyStock = shopFilters.elements.stock.checked;
      let visible = 0;

      cards.forEach((card) => {
        const d = card.dataset;
        const ok = (!q || card.textContent.toLowerCase().includes(q))
          && (!kats.length || kats.includes(d.cat))
          && (!brands.length || brands.includes(d.brand))
          && (!tiers.length || tiers.includes(d.tier))
          && Number(d.price) <= maxPrice
          && (!onlyStock || d.stock !== 'out');
        card.hidden = !ok;
        if (ok) visible += 1;
      });

      const sorted = [...cards].sort((a, b) => {
        switch (sortSelect.value) {
          case 'cena-asc': return a.dataset.price - b.dataset.price;
          case 'cena-desc': return b.dataset.price - a.dataset.price;
          case 'ime': return $('.product-name', a).textContent.localeCompare($('.product-name', b).textContent, 'sl');
          default: return a.dataset.order - b.dataset.order;
        }
      });
      sorted.forEach((card) => grid.appendChild(card));

      const [verb, noun] = plural(visible);
      countEl.innerHTML = `${verb} <strong>${visible}</strong> ${noun}`;
      emptyEl.hidden = visible > 0;
      priceOut.textContent = `${maxPrice} €`;

      chips.forEach((chip) => {
        const v = chip.dataset.chip;
        chip.classList.toggle('active', v ? kats.length === 1 && kats[0] === v : kats.length === 0);
      });
    }

    chips.forEach((chip) => chip.addEventListener('click', () => {
      $$('[name="kat"]', shopFilters).forEach((cb) => { cb.checked = cb.value === chip.dataset.chip; });
      apply();
    }));

    shopFilters.addEventListener('input', apply);
    shopFilters.addEventListener('change', apply);
    shopFilters.addEventListener('submit', (e) => e.preventDefault());
    shopFilters.addEventListener('reset', () => setTimeout(apply));
    sortSelect.addEventListener('change', apply);

    const filtersToggle = $('.filters-toggle');
    filtersToggle.addEventListener('click', () => {
      const open = $('#filters-panel').classList.toggle('open');
      filtersToggle.setAttribute('aria-expanded', open);
    });

    apply();
  }

  /* ---------- Storitve: naročilo servisa s terminom ---------- */
  const booking = $('#booking-form');
  if (booking) {
    const f = booking.elements;
    const slotsEl = $('#slots');
    const SLOTS = ['9.00', '10.00', '11.00', '12.00', '14.00', '15.00', '16.00', '17.00'];
    const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const fmtDate = (iso) => {
      const d = new Date(`${iso}T00:00`);
      return `${d.toLocaleDateString('sl-SI', { weekday: 'long' })}, ${d.toLocaleDateString('sl-SI')}`;
    };

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    f.datum.min = toISO(tomorrow);

    // »Naroči →« pri storitvi vnaprej izbere storitev v obrazcu
    $$('[data-service]').forEach((link) => link.addEventListener('click', () => {
      f.storitev.value = link.dataset.service;
    }));

    function renderSlots() {
      const value = f.datum.value;
      if (!value) {
        slotsEl.innerHTML = '<p class="hint">Najprej izberite datum.</p>';
        return;
      }
      const day = new Date(`${value}T00:00`).getDay();
      if (day === 0) {
        slotsEl.innerHTML = '<p class="hint">Ob nedeljah je servis zaprt. Izberite drug dan.</p>';
        return;
      }
      const list = day === 6 ? SLOTS.slice(0, 4) : SLOTS;
      // zasedenost terminov je za predstavitev določena iz datuma (vedno enaka za isti dan)
      let seed = [...value].reduce((a, ch) => (Math.imul(a, 31) + ch.charCodeAt(0)) >>> 0, 7);
      slotsEl.innerHTML = list.map((t) => {
        seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
        const busy = (seed >>> 16) % 3 === 0;
        return `<label class="slot" title="${busy ? 'Zasedeno' : 'Prosto'}"><input type="radio" name="termin" value="${t}" ${busy ? 'disabled' : 'required'}><span>${t}</span></label>`;
      }).join('');
    }
    f.datum.addEventListener('change', renderSlots);

    booking.addEventListener('submit', (e) => {
      e.preventDefault();
      if (new Date(`${f.datum.value}T00:00`).getDay() === 0) { f.datum.focus(); return; }
      const termin = booking.querySelector('[name="termin"]:checked');
      if (!termin) { toast('Izberite prost termin za oddajo naprave.'); return; }

      const id = `BF-2026-${Math.floor(1100 + Math.random() * 8900)}`;
      const zahtevki = store.get('bytefix-zahtevki', []);
      zahtevki.push({
        id,
        naprava: f.naprava.value,
        storitev: f.storitev.options[f.storitev.selectedIndex].text,
        datum: f.datum.value,
        termin: termin.value,
      });
      store.set('bytefix-zahtevki', zahtevki);

      $('#ticket-id').textContent = id;
      $('#success-text').textContent = `Napravo pričakujemo ${fmtDate(f.datum.value)}, ob ${termin.value}. Potrditev smo poslali na ${f.email.value}.`;
      $('#booking-box').hidden = true;
      $('#booking-success').hidden = false;
      $('#narocilo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#booking-again').addEventListener('click', () => {
      booking.reset();
      renderSlots();
      $('#booking-box').hidden = false;
      $('#booking-success').hidden = true;
    });
    $('#track-new').addEventListener('click', () => {
      trackNumber($('#ticket-id').textContent);
      $('#sledenje').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- Storitve: sledenje popravilu ---------- */
  const STEPS = ['Sprejeto', 'Diagnostika', 'Čaka na del', 'Popravljeno', 'Pripravljeno za prevzem'];
  const DEMO = {
    'BF-2026-1042': {
      naprava: 'Prenosnik Lenovo Legion 5',
      storitev: 'Čiščenje in termalna pasta',
      status: 2,
      opomba: 'Pri diagnostiki smo ugotovili okvarjen ventilator. Nov del je naročen in bo prispel 11. 12. 2026.',
      cena: '75,00 €',
    },
    'BF-2026-0987': {
      naprava: 'Namizni računalnik',
      storitev: 'Menjava ali nadgradnja diska',
      status: 4,
      opomba: 'Vgrajen nov disk SSD 1 TB, sistem in podatki so preneseni. Napravo lahko prevzamete v delovnem času.',
      cena: '129,90 €',
    },
  };

  const trackForm = $('#track-form');
  const trackResult = $('#track-result');

  function trackNumber(raw) {
    if (!trackForm) return;
    const id = raw.trim().toUpperCase();
    $('#track-input').value = id;
    trackResult.hidden = false;

    let data = DEMO[id];
    if (!data) {
      const own = store.get('bytefix-zahtevki', []).find((z) => z.id === id);
      if (own) {
        const datum = new Date(`${own.datum}T00:00`).toLocaleDateString('sl-SI');
        data = {
          naprava: own.naprava,
          storitev: own.storitev,
          status: 0,
          opomba: `Zahtevek je sprejet. Napravo pričakujemo ${datum} ob ${own.termin}, nato začnemo z diagnostiko.`,
          cena: 'po diagnostiki',
        };
      }
    }

    if (!data) {
      trackResult.innerHTML = `<p class="track-error">Zahtevka <strong>${esc(id)}</strong> nismo našli. Preverite, ali ste številko vpisali pravilno.</p>`;
      return;
    }

    trackResult.innerHTML = `
      <h3>${esc(id)}</h3>
      <p class="device">${esc(data.naprava)} · ${esc(data.storitev)}</p>
      <ol class="timeline">
        ${STEPS.map((step, i) => {
          const cls = i < data.status ? 'done' : i === data.status ? (i === STEPS.length - 1 ? 'done current' : 'current') : '';
          const sub = i === data.status ? '<small>Trenutno stanje</small>' : '';
          return `<li class="${cls}">${step}${sub}</li>`;
        }).join('')}
      </ol>
      <div class="note-box">
        <p><strong>Opomba serviserja:</strong> ${esc(data.opomba)}</p>
        <p><strong>Cena popravila:</strong> ${esc(data.cena)}</p>
      </div>`;
  }

  if (trackForm) {
    trackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      trackNumber($('#track-input').value);
    });
    $$('[data-demo]').forEach((b) => b.addEventListener('click', () => trackNumber(b.dataset.demo)));

    // številka zahtevka, poslana z domače strani (storitve.html?zahtevek=...)
    const fromHome = new URLSearchParams(location.search).get('zahtevek');
    if (fromHome) {
      trackNumber(fromHome);
      window.addEventListener('load', () => $('#sledenje').scrollIntoView({ block: 'start' }));
    }
  }
})();
