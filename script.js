/* =========================================================
   Александровское Резиденс — логика каталога и брони
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const PHONE_TEXT = '+7 913 818-13-74';
  const PHONE_DIGITS = '79138181374';

  /* ---------------- Каталог ---------------- */
  const apartments = [
    {
      n: '01', name: 'Комната «Обь»', cat: 'economy', catName: 'Эконом',
      desc: 'Одно спальное место, стол и шкаф. Вариант для короткой командировки, когда нужна только ночёвка.',
      price: 2500, guests: 1, capacity: 1, beds: '1 односпальная', area: '10 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка'], mood: ['work']
    },
    {
      n: '02', name: 'Комната «Кедр»', cat: 'economy', catName: 'Эконом',
      desc: 'Компактная комната с рабочей зоной. Тихий двор, отдельный вход, кухня на этаже.',
      price: 2500, guests: 1, capacity: 1, beds: '1 односпальная', area: '12 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка'], mood: ['work']
    },
    {
      n: '03', name: 'Квартира «Тайга»', cat: 'comfort', catName: 'Комфорт',
      desc: 'Светлая комната с ортопедическим матрасом и рабочим столом. Подходит на неделю и дольше.',
      price: 3000, guests: 2, capacity: 2, beds: '1 двуспальная', area: '18 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка'], mood: ['work', 'rest']
    },
    {
      n: '04', name: 'Квартира «Север»', cat: 'comfort', catName: 'Комфорт',
      desc: 'Улучшенная шумоизоляция и спутниковое ТВ. Окна во двор, летом тихо и прохладно.',
      price: 3000, guests: 2, capacity: 2, beds: '1 двуспальная', area: '20 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка'], mood: ['work', 'rest']
    },
    {
      n: '05', name: 'Квартира «Вахта»', cat: 'comfort', catName: 'Комфорт-плюс',
      desc: 'Две раздельные кровати и большой шкаф. Рассчитана на длительное проживание бригады из двух человек.',
      price: 3000, guests: 2, capacity: 2, beds: '2 односпальные', area: '22 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка', 'Парковка'], mood: ['work']
    },
    {
      n: '06', name: 'Квартира «Александровская»', cat: 'comfort', catName: 'Комфорт-плюс',
      desc: 'Просторная комната с двумя спальными местами и обеденным столом. Удобно для семьи с ребёнком.',
      price: 3000, guests: 3, capacity: 3, beds: '1 двуспальная + 1 односпальная', area: '26 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка'], mood: ['work', 'rest']
    },
    {
      n: '07', name: 'Квартира «Сибирь»', cat: 'business', catName: 'Бизнес',
      desc: 'Увеличенная площадь, полноценное рабочее место и Smart ТВ. Для тех, кто работает из номера.',
      price: 4000, guests: 2, capacity: 2, beds: '1 двуспальная', area: '28 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка', 'Парковка'], mood: ['work']
    },
    {
      n: '08', name: 'Квартира «Геолог»', cat: 'business', catName: 'Бизнес',
      desc: 'Отдельная зона отдыха и дизайнерский текстиль. Тихая сторона дома, хороший вариант на выходные.',
      price: 4000, guests: 2, capacity: 3, beds: '1 двуспальная + диван', area: '30 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка'], mood: ['work', 'rest']
    },
    {
      n: '09', name: 'Квартира «Нефтяник»', cat: 'business', catName: 'Бизнес-плюс',
      desc: 'Повышенный комфорт для ИТР и руководителей: просторная спальня, гостиная зона, парковка у входа.',
      price: 4000, guests: 3, capacity: 3, beds: '1 двуспальная + диван', area: '34 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка', 'Парковка'], mood: ['work']
    },
    {
      n: '10', name: 'Студия «Томск-Север»', cat: 'premium', catName: 'Студия люкс',
      desc: 'Единое пространство с зоной отдыха и премиум-комплектацией. Светлая, с большими окнами.',
      price: 5000, guests: 2, capacity: 3, beds: '1 большая двуспальная', area: '36 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка', 'Парковка'], mood: ['rest']
    },
    {
      n: '11', name: 'Апартаменты «Премьер»', cat: 'premium', catName: 'Апартаменты',
      desc: 'Две комнаты, расширенный пакет каналов и максимальная тишина. Для семьи или двух коллег.',
      price: 5000, guests: 3, capacity: 4, beds: '1 двуспальная + 2 односпальные', area: '42 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка', 'Парковка'], mood: ['rest', 'work']
    },
    {
      n: '12', name: 'Апартаменты «Губернаторские»', cat: 'premium', catName: 'VIP',
      desc: 'Флагманский вариант фонда: гостиная, спальня, увеличенная ванная. Принимаем руководство и делегации.',
      price: 5000, guests: 4, capacity: 4, beds: '1 двуспальная + диван', area: '48 м²',
      tags: ['Wi-Fi', 'ТВ', 'Кухня', 'Стирка', 'Парковка'], mood: ['rest', 'work']
    }
  ];

  const amenities = [
    { icon: 'i-wifi', title: 'Wi-Fi 100 Мбит/с', text: 'Хватает на видеозвонки и работу с документами' },
    { icon: 'i-kitchen', title: 'Кухня 24/7', text: 'Плита, микроволновка, холодильник, посуда' },
    { icon: 'i-wash', title: 'Стирка включена', text: 'Машинка и сушилка, порошок уже есть' },
    { icon: 'i-tv', title: 'Спутниковое ТВ', text: 'Десятки каналов в каждой квартире' },
    { icon: 'i-car', title: 'Парковка во дворе', text: 'Бесплатно, место есть и для служебной машины' },
    { icon: 'i-clock', title: 'Заселение 24/7', text: 'Встретим ночью и рано утром по звонку' },
    { icon: 'i-receipt', title: 'Чек и документы', text: 'Договор, акт и кассовый чек 54-ФЗ' },
    { icon: 'i-coffee', title: 'Чай и кофе', text: 'Бесплатно, чтобы не искать магазин с дороги' }
  ];

  const documents = [
    'Договор краткосрочного найма жилого помещения',
    'Акт выполненных работ и оказанных услуг',
    'Кассовый чек с QR-кодом (54-ФЗ, онлайн-касса)',
    'Справка о проживании для бухгалтерии',
    'Счёт и реквизиты для оплаты по безналу'
  ];

  const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"></use></svg>`;
  const rub = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ');

  /* ---------------- Рендер каталога ---------------- */
  const grid = $('#apartmentsGrid');
  const empty = $('#catalogEmpty');
  const countEl = $('#resultCount');

  const cardHTML = (a, i) => `
    <article class="card"
      data-category="${a.cat}"
      data-capacity="${a.capacity}"
      data-mood="${a.mood.join(' ')}"
      data-price="${a.price}">
      <div class="card__media">
        <picture>
          <source type="image/webp" srcset="assets/apt-${i + 1}-480.webp 480w, assets/apt-${i + 1}-960.webp 960w, assets/apt-${i + 1}-1600.webp 1600w" sizes="(max-width:760px) 100vw, (max-width:1080px) 50vw, 33vw">
          <img src="assets/apt-${i + 1}.jpg" alt="${a.name} — интерьер" loading="lazy" decoding="async" width="1448" height="1086">
        </picture>
        <span class="card__badge">${a.catName}</span>
        <span class="card__num">${a.n}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${a.name}</h3>
        <p class="card__desc">${a.desc}</p>
        <div class="card__meta">
          <span>${icon('i-guests')} до ${a.capacity}</span>
          <span>${icon('i-bed')} ${a.beds}</span>
          <span>${icon('i-area')} ${a.area}</span>
        </div>
        <div class="card__icons">
          ${a.tags.map(t => {
            const map = { 'Wi-Fi': 'i-wifi', 'ТВ': 'i-tv', 'Кухня': 'i-kitchen', 'Стирка': 'i-wash', 'Парковка': 'i-park' };
            return `<span>${icon(map[t] || 'i-check')} ${t}</span>`;
          }).join('')}
        </div>
        <div class="card__foot">
          <div class="card__price">
            <strong>${rub(a.price)} ₽</strong>
            <span>с человека в ночь · без сборов</span>
          </div>
          <button class="card__btn js-book" type="button" data-apartment="${a.name}" aria-label="Забронировать ${a.name}">${icon('i-arrow')}</button>
        </div>
      </div>
    </article>`;

  if (grid) grid.innerHTML = apartments.map(cardHTML).join('');

  /* ---------------- Фильтры ---------------- */
  const state = { cat: 'all', guests: 0, mood: 'all' };

  function applyFilters() {
    const cards = $$('#apartmentsGrid .card');
    let shown = 0;
    cards.forEach((card) => {
      const okCat = state.cat === 'all' || card.dataset.category === state.cat;
      const cap = Number(card.dataset.capacity);
      const okGuests = !state.guests || cap >= state.guests;
      const okMood = state.mood === 'all' || card.dataset.mood.split(' ').includes(state.mood);
      const visible = okCat && okGuests && okMood;
      card.classList.toggle('is-hidden', !visible);
      if (visible) shown++;
    });
    if (countEl) countEl.textContent = `Показано ${shown} из ${cards.length}`;
    if (empty) empty.hidden = shown !== 0;
    if (grid) grid.hidden = shown === 0;
  }

  $$('#filters .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('#filters .chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.cat = chip.dataset.filter;
      applyFilters();
    });
  });

  const guestFilter = $('#guestFilter');
  if (guestFilter) guestFilter.addEventListener('change', () => {
    state.guests = Number(guestFilter.value) || 0;
    applyFilters();
  });

  applyFilters();

  /* ---------------- Поиск в hero ---------------- */
  const searchForm = $('#searchForm');
  if (searchForm) {
    const today = new Date();
    const iso = (d) => d.toISOString().slice(0, 10);
    const inEl = $('#searchIn');
    const outEl = $('#searchOut');
    if (inEl && !inEl.value) inEl.value = iso(today);
    if (outEl && !outEl.value) {
      const t = new Date(today.getTime() + 86400000);
      outEl.value = iso(t);
    }
    if (inEl && outEl) {
      inEl.min = iso(today);
      inEl.addEventListener('change', () => { outEl.min = inEl.value || iso(today); });
    }

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const guests = Number($('#searchGuests').value);
      const mood = $('#searchMood').value;
      state.guests = guests;
      state.mood = mood;
      state.cat = 'all';
      $$('#filters .chip').forEach((c) => c.classList.toggle('is-active', c.dataset.filter === 'all'));
      const gf = $('#guestFilter');
      if (gf) gf.value = guests >= 4 ? '4' : String(guests);
      applyFilters();
      const target = $('#apartments');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------------- Удобства и документы ---------------- */
  const amEl = $('#amenities');
  if (amEl) {
    amEl.innerHTML = amenities.map((a) => `
      <div class="amenity">
        ${icon(a.icon)}
        <div><strong>${a.title}</strong><span>${a.text}</span></div>
      </div>`).join('');
  }
  const docList = $('#docList');
  if (docList) {
    docList.innerHTML = documents.map((d) => `<li>${icon('i-check')}<span>${d}</span></li>`).join('');
  }

  /* ---------------- QR-заглушка в чеке ---------------- */
  const qr = $('#qrCode');
  if (qr) {
    let seed = 20261210;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    let cells = '';
    for (let i = 0; i < 49; i++) {
      const r = Math.floor(i / 7), c = i % 7;
      const finder = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      const on = finder || rnd() > 0.46;
      cells += `<i class="${on ? '' : 'off'}"></i>`;
    }
    qr.innerHTML = cells;
  }

  /* ---------------- Прелоадер ---------------- */
  const preloader = $('#preloader');
  const finishLoading = () => {
    if (!preloader || preloader.classList.contains('is-done')) return;
    preloader.classList.add('is-done');
    document.body.classList.remove('is-loading');
  };
  if (document.readyState === 'complete') setTimeout(finishLoading, 400);
  else window.addEventListener('load', () => setTimeout(finishLoading, 400));
  setTimeout(finishLoading, 1800);

  /* ---------------- Шапка и мобильное меню (нативный popover) ---------------- */
  const header = $('#header');
  const burger = $('#burger');
  const navList = $('#navList');
  const onScrollHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  if (navList && burger) {
    const hasPopover = 'popover' in HTMLElement.prototype;
    const collapsedMQ = window.matchMedia('(max-width:1080px)');

    const syncNav = () => {
      const collapsed = collapsedMQ.matches;
      header.classList.toggle('is-wide', !collapsed);
      if (hasPopover) {
        if (collapsed && !navList.hasAttribute('popover')) navList.setAttribute('popover', 'auto');
        if (!collapsed && navList.hasAttribute('popover')) navList.removeAttribute('popover');
      } else {
        navList.classList.add('nav--manual');
        if (!collapsed) {
          navList.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        }
      }
    };
    if (collapsedMQ.addEventListener) collapsedMQ.addEventListener('change', syncNav);
    else if (collapsedMQ.addListener) collapsedMQ.addListener(syncNav);
    syncNav();

    if (hasPopover) {
      navList.addEventListener('toggle', (e) => {
        burger.setAttribute('aria-expanded', String(e.newState === 'open'));
      });
    } else {
      burger.addEventListener('click', () => {
        const open = !navList.classList.contains('is-open');
        navList.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
      });
    }
    $$('a', navList).forEach((a) => a.addEventListener('click', () => {
      if (hasPopover && navList.matches(':popover-open')) navList.hidePopover();
      else navList.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ---------------- Reveal ---------------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = `${Math.min(i * 55, 220)}ms`;
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------- Parallax + curtain ---------------- */
  const heroScene = $('#heroScene');
  const heroLayers = $$('.hero__scene [data-depth]');
  const chapter = $('#chapter');
  const chapterStage = $('#chapter .chapter__stage');
  const chapterReveal = $('.chapter__reveal');
  const locSection = $('#location');
  const locNight = $('.location__night');
  const locLayers = $$('.location [data-depth]');
  const comfortImg = $('.comfort__photo img');
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function onScroll() {
    const y = window.scrollY;
    const vh = window.innerHeight;

    if (!reduced && heroScene && y < vh * 1.2) {
      heroLayers.forEach((el) => {
        const d = parseFloat(el.dataset.depth || 0);
        el.style.transform = `translate3d(0,${(y * d).toFixed(1)}px,0)`;
      });
    }

    if (chapter && chapterStage) {
      const r = chapter.getBoundingClientRect();
      const total = Math.max(1, r.height - vh);
      const p = clamp(-r.top / total, 0, 1);
      // Занавес расходится по мере прокрутки, текст стоит между створками
      const open = clamp(p / 0.72, 0, 1);
      const eased = open * open * (3 - 2 * open);
      const curtain = 0.18 + 0.82 * eased;
      chapterStage.style.setProperty('--curtain', (reduced ? 1 : curtain).toFixed(4));
      if (chapterReveal) chapterReveal.style.opacity = '1';
    }

    if (locSection && locNight) {
      const r = locSection.getBoundingClientRect();
      const p = clamp((vh - r.top) / (r.height + vh), 0, 1);
      locNight.style.opacity = String(clamp((p - 0.32) * 1.9, 0, 1));
      if (!reduced) {
        const off = -r.top * 0.08;
        locLayers.forEach((el) => {
          el.style.transform = `translate3d(0,${off.toFixed(1)}px,0) scale(1.1)`;
        });
      }
    }

    if (!reduced && comfortImg) {
      const r = comfortImg.getBoundingClientRect();
      if (r.bottom > -200 && r.top < vh + 200) {
        comfortImg.style.transform = `translate3d(0,${(-(r.top - vh / 2) * 0.05).toFixed(1)}px,0) scale(1.08)`;
      }
    }

    ticking = false;
  }
  function requestScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScroll();

  /* ---------------- Мобильная панель ---------------- */
  const mobileBar = $('#mobileBar');
  const heroSection = $('#top');
  if (mobileBar && heroSection && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      mobileBar.classList.toggle('is-visible', !e.isIntersecting);
    }, { threshold: 0 }).observe(heroSection);
  }

  /* ---------------- Модалка брони ---------------- */
  const modal = $('#modal');
  const form = $('#bookForm');
  const aptSelect = $('#bookApartment');

  if (aptSelect) {
    aptSelect.innerHTML = ['Любая свободная квартира', ...apartments.map((a) => a.name)]
      .map((v) => `<option>${v}</option>`).join('');
  }

  function openModal(apartment) {
    if (!modal) return;
    if (apartment && aptSelect) aptSelect.value = apartment;
    const inEl = $('#bookIn');
    const outEl = $('#bookOut');
    const sIn = $('#searchIn');
    const sOut = $('#searchOut');
    if (inEl && !inEl.value && sIn) inEl.value = sIn.value;
    if (outEl && !outEl.value && sOut) outEl.value = sOut.value;
    const g = $('#searchGuests');
    const bg = $('#bookGuests');
    if (bg && g) bg.selectedIndex = Math.min(Number(g.value) - 1, 2);
    modal.showModal();
  }

  function closeModal() { if (modal && modal.open) modal.close(); }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-book');
    if (!btn) return;
    e.preventDefault();
    openModal(btn.dataset.apartment);
  });

  $$('#modal [data-close]').forEach((el) => el.addEventListener('click', closeModal));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (!e.target.closest('.modal__card')) closeModal();
    });
  }

  if (form) {
    const nameInput = $('#bookName');
    const phoneInput = $('#bookPhone');
    const fields = [nameInput, phoneInput].filter(Boolean);

    const validate = (input) => {
      if (!input) return true;
      const errEl = document.getElementById(`${input.id}Error`);
      let msg = '';
      if (input === nameInput && input.value.trim().length < 2) msg = 'Укажите имя — от 2 символов.';
      if (input === phoneInput && input.value.replace(/\D/g, '').length < 10) msg = 'Укажите телефон — не менее 10 цифр.';
      if (errEl) errEl.textContent = msg;
      input.classList.toggle('is-invalid', Boolean(msg));
      input.setAttribute('aria-invalid', String(Boolean(msg)));
      return !msg;
    };

    fields.forEach((input) => {
      input.addEventListener('blur', () => validate(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) validate(input);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstInvalid = fields.find((input) => !validate(input));
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      const name = $('#bookName').value.trim();
      const phone = $('#bookPhone').value.trim();
      const checkin = $('#bookIn').value;
      const checkout = $('#bookOut').value;
      const guests = $('#bookGuests').value;
      const apt = aptSelect ? aptSelect.value : 'любая';
      const fmt = (d) => {
        if (!d) return 'уточню';
        const p = d.split('-');
        return `${p[2]}.${p[1]}.${p[0]}`;
      };
      const text =
        `Здравствуйте! Хочу забронировать квартиру в с. Александровском.\n\n` +
        `Квартира: ${apt}\n` +
        `Имя: ${name}\n` +
        `Телефон: ${phone}\n` +
        `Заезд: ${fmt(checkin)}\n` +
        `Выезд: ${fmt(checkout)}\n` +
        `Гостей: ${guests}\n\n` +
        `Прошу подтвердить наличие и стоимость.`;
      window.open(`https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      closeModal();
    });
  }

  /* ---------------- Экспорт для проверок ---------------- */
  window.__site = { apartments, state, applyFilters, PHONE_TEXT };
})();
