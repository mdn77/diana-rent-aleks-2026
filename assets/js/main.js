(function () {
  'use strict';

  /* ---------- мобильное меню ---------- */
  var burger = document.getElementById('burger');
  var navList = document.getElementById('navList');
  if (burger && navList) {
    burger.addEventListener('click', function () {
      var open = navList.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navList.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        navList.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navList.classList.contains('is-open')) {
        navList.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  /* ---------- cookie + Яндекс.Метрика ---------- */
  var cookieBar = document.getElementById('cookieBar');
  var stored = null;
  try { stored = localStorage.getItem('gzh_cookie'); } catch (e) { stored = null; }

  function initMetrika() {
    var id = window.GZH && window.GZH.metrikaId;
    if (!id || window.__ymInit) return;
    window.__ymInit = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  }

  if (cookieBar && !stored) cookieBar.hidden = false;
  document.querySelectorAll('[data-cookie]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-cookie');
      try { localStorage.setItem('gzh_cookie', val); } catch (e) {}
      if (cookieBar) cookieBar.hidden = true;
      if (val === 'all') initMetrika();
    });
  });
  if (stored === 'all') initMetrika();

  /* ---------- ИИ-консультант ---------- */
  var aiPanel = document.getElementById('aiPanel');
  var aiOpeners = Array.from(document.querySelectorAll('.js-ai-open'));
  var aiClose = document.getElementById('aiClose');
  var aiForm = document.getElementById('aiForm');
  var aiInput = document.getElementById('aiInput');
  var aiLog = document.getElementById('aiLog');
  var history = [];

  function aiSetOpen(open) {
    if (!aiPanel || !aiOpeners.length) return;
    aiPanel.hidden = !open;
    aiOpeners.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    if (open) {
      setTimeout(function () { if (aiInput) aiInput.focus(); }, 50);
    }
  }
  aiOpeners.forEach(function (btn) {
    btn.addEventListener('click', function () { aiSetOpen(aiPanel.hidden); });
  });
  if (aiClose) aiClose.addEventListener('click', function () { aiSetOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && aiPanel && !aiPanel.hidden) {
      aiSetOpen(false);
      if (aiOpeners[0]) aiOpeners[0].focus();
    }
  });

  function aiMessage(text, cls) {
    var div = document.createElement('div');
    div.className = 'ai-msg ' + cls;
    div.textContent = text;
    if (aiLog) aiLog.appendChild(div);
    if (aiLog) aiLog.scrollTop = aiLog.scrollHeight;
    return div;
  }

  if (aiForm) {
    aiForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (aiInput.value || '').trim();
      if (!text) return;
      aiMessage(text, 'ai-msg--user');
      history.push({ role: 'user', content: text });
      aiInput.value = '';
      var typing = aiMessage('Печатает…', 'ai-msg--bot ai-msg--typing');
      var btn = aiForm.querySelector('button[type=submit]');
      if (btn) btn.disabled = true;
      fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-10) })
      })
        .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'Ошибка сервера.' }; }); })
        .then(function (data) {
          typing.remove();
          if (data.ok) {
            aiMessage(data.answer, 'ai-msg--bot');
            history.push({ role: 'assistant', content: data.answer });
          } else {
            aiMessage(data.error || 'Не удалось получить ответ.', 'ai-msg--error');
          }
        })
        .catch(function () {
          typing.remove();
          aiMessage('Нет связи с сервером. Попробуйте позже или позвоните нам.', 'ai-msg--error');
        })
        .finally(function () { if (btn) btn.disabled = false; aiInput.focus(); });
    });
  }

  /* ---------- бронирование (AJAX с фолбэком) ---------- */
  var bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    var result = document.getElementById('bookingResult');
    bookingForm.addEventListener('submit', function (e) {
      if (!bookingForm.checkValidity()) return; // браузер покажет подсказки
      if (!window.fetch || !window.FormData) return; // обычная отправка
      e.preventDefault();
      var btn = bookingForm.querySelector('button[type=submit]');
      if (btn) btn.disabled = true;
      fetch(bookingForm.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(bookingForm)
      })
        .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'Ошибка сервера.' }; }); })
        .then(function (data) {
          if (!result) return;
          result.hidden = false;
          if (data.ok) {
            result.textContent = 'Заявка отправлена! Администратор свяжется с вами. Для повторной заявки обновите страницу.';
            result.style.background = '';
            bookingForm.reset();
          } else {
            result.textContent = data.error || 'Не удалось отправить заявку.';
            result.style.background = '#fdecea';
            result.style.color = '#b3261e';
          }
          result.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        })
        .catch(function () {
          if (result) {
            result.hidden = false;
            result.textContent = 'Нет связи с сервером. Позвоните нам — мы забронируем по телефону.';
            result.style.background = '#fdecea';
            result.style.color = '#b3261e';
          }
        })
        .finally(function () { if (btn) btn.disabled = false; });
    });
  }

  /* ---------- галерея номера ---------- */
  var mainImg = document.getElementById('roomMain');
  var galleryItems = Array.from(document.querySelectorAll('.room-thumb'));
  document.querySelectorAll('.room-thumb').forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      if (!mainImg) return;
      mainImg.src = thumb.getAttribute('data-src');
      document.querySelectorAll('.room-thumb').forEach(function (t) { t.classList.remove('is-active'); });
      thumb.classList.add('is-active');
    });
  });

  /* ---------- лайтбокс ---------- */
  var lightbox = null;
  var lightboxImg = null;
  var lightboxCounter = null;
  var lightboxSources = [];
  var lightboxIndex = 0;

  function buildLightbox() {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Просмотр фотографий');
    lightbox.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="Закрыть">✕</button>' +
      '<button type="button" class="lightbox__prev" aria-label="Предыдущее фото">‹</button>' +
      '<img alt="Фото гостиницы «Газовик»">' +
      '<button type="button" class="lightbox__next" aria-label="Следующее фото">›</button>' +
      '<span class="lightbox__counter"></span>';
    document.body.appendChild(lightbox);
    lightboxImg = lightbox.querySelector('img');
    lightboxCounter = lightbox.querySelector('.lightbox__counter');
    lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox__prev').addEventListener('click', function () { stepLightbox(-1); });
    lightbox.querySelector('.lightbox__next').addEventListener('click', function () { stepLightbox(1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function showLightbox(index) {
    if (!lightbox) buildLightbox();
    lightboxIndex = (index + lightboxSources.length) % lightboxSources.length;
    lightboxImg.src = lightboxSources[lightboxIndex];
    lightboxCounter.textContent = (lightboxIndex + 1) + ' / ' + lightboxSources.length;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox__close').focus();
  }

  function stepLightbox(dir) {
    showLightbox(lightboxIndex + dir);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-lightbox').forEach(function (btn, i, all) {
    btn.addEventListener('click', function () {
      lightboxSources = all.map(function (b) { return b.getAttribute('data-full'); });
      showLightbox(i);
    });
  });

  if (mainImg) {
    var zoomBtn = document.getElementById('roomZoom');
    var openRoom = function () {
      lightboxSources = galleryItems.length
        ? galleryItems.map(function (t) { return t.getAttribute('data-src'); })
        : [mainImg.src];
      var active = galleryItems.findIndex(function (t) { return t.classList.contains('is-active'); });
      showLightbox(active > -1 ? active : 0);
    };
    var mainFigure = mainImg.closest('.room-detail__main');
    if (mainFigure) mainFigure.addEventListener('click', openRoom);
    if (zoomBtn) zoomBtn.addEventListener('click', function (e) { e.stopPropagation(); openRoom(); });
  }

  /* ---------- поиск: даты ---------- */
  var searchForm = document.getElementById('searchForm');
  if (searchForm) {
    var inDate = searchForm.querySelector('input[name=checkin]');
    var outDate = searchForm.querySelector('input[name=checkout]');
    if (inDate && outDate) {
      inDate.addEventListener('change', function () {
        if (!inDate.value) return;
        var d = new Date(inDate.value);
        d.setDate(d.getDate() + 1);
        var iso = d.toISOString().slice(0, 10);
        outDate.min = iso;
        if (!outDate.value || outDate.value <= inDate.value) outDate.value = iso;
      });
    }
  }

  /* ---------- бронирование: даты ---------- */
  var bf = document.getElementById('bookingForm');
  if (bf) {
    var bi = bf.querySelector('input[name=checkin]');
    var bo = bf.querySelector('input[name=checkout]');
    if (bi && bo) {
      bi.addEventListener('change', function () {
        if (!bi.value) return;
        var d = new Date(bi.value);
        d.setDate(d.getDate() + 1);
        var iso = d.toISOString().slice(0, 10);
        bo.min = iso;
        if (!bo.value || bo.value <= bi.value) bo.value = iso;
      });
    }
  }
  /* ---------- нижняя панель: подсветка активного раздела ---------- */
  var mobileBar = document.querySelector('.mobile-bar');
  if (mobileBar) {
    var path = location.pathname.replace(/\/+$/, '') || '/';
    if (path.indexOf('/bronirovanie') === 0) {
      var bookLink = mobileBar.querySelector('.mobile-bar__book');
      if (bookLink) {
        bookLink.setAttribute('href', '#booking');
        bookLink.setAttribute('aria-label', 'Перейти к форме брони');
        bookLink.innerHTML = bookLink.innerHTML.replace('Забронировать', 'К форме');
        bookLink.addEventListener('click', function (e) {
          var target = document.getElementById('booking');
          if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
      }
    }
    mobileBar.querySelectorAll('a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').replace(/\/+$/, '') || '/';
      if (href !== '/' && href.charAt(0) === '/' && path.indexOf(href) === 0) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---------- подсветка текущего пункта меню ---------- */
  var navLinks = document.querySelectorAll('.nav__list a');
  var currentPath = location.pathname.replace(/\/+$/, '') || '/';
  navLinks.forEach(function (a) {
    var href = (a.getAttribute('href') || '').replace(/\/+$/, '') || '/';
    if (href !== '/' && currentPath.indexOf(href) === 0) a.setAttribute('aria-current', 'page');
  });
})();
