/* ==========================================================================
   KK LIMO — Rudolf Nemec (Kežmarok)
   Ashade Interactive UI Engine (Desktop & Mobile Micro-Interactions)
   ========================================================================== */
(() => {
  'use strict';

  const isEN = document.documentElement.lang === 'en';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Page Load & Smooth Unload Transitions */
  function markPageLoaded() {
    document.body.classList.remove('is-unloading');
    requestAnimationFrame(() => {
      document.body.classList.add('is-loaded');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', markPageLoaded);
  } else {
    markPageLoaded();
  }

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) markPageLoaded();
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (
      link.target === '_blank' ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
      link.hasAttribute('download')
    ) return;

    const rawHref = link.getAttribute('href') || '';
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('https://wa.me')
    ) return;

    let targetUrl;
    try {
      targetUrl = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (
      targetUrl.pathname === window.location.pathname &&
      targetUrl.search === window.location.search &&
      targetUrl.hash
    ) return;

    if (!prefersReducedMotion && !('onpagereveal' in window)) {
      e.preventDefault();
      document.body.classList.add('is-unloading');
      setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 240);
    }
  });

  /* 2. Scroll State: Sticky Header & Right-Rail Back to Top */
  function syncScrollState() {
    const y = window.scrollY || window.pageYOffset;
    document.body.classList.toggle('has-scrolled', y > 32);
    document.body.classList.toggle('has-to-top', y > 240);
  }

  window.addEventListener('scroll', syncScrollState, { passive: true });
  syncScrollState();

  const backToTopBtn = document.getElementById('ashade-back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* 3. Scroll-Reveal Stagger (.ashade-reveal -> .is-inview) */
  const revealNodes = document.querySelectorAll('.ashade-reveal');
  if (revealNodes.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach((el) => el.classList.add('is-inview'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-inview');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
      );
      revealNodes.forEach((el) => revealObserver.observe(el));
    }
  }

  /* 4. Fullscreen Staggered Mobile Menu (<dialog>) */
  const mobileDialog = document.getElementById('ashade-mobile-menu');
  const mobileOpenBtn = document.getElementById('ashade-mobile-open');
  const mobileCloseBtn = document.getElementById('ashade-mobile-close');

  function openMobileMenu() {
    if (!mobileDialog) return;
    if (typeof mobileDialog.showModal === 'function') {
      mobileDialog.showModal();
    } else {
      mobileDialog.setAttribute('open', '');
    }
    mobileOpenBtn?.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        mobileDialog.classList.add('is-menu-ready');
      });
    });
  }

  function closeMobileMenu() {
    if (!mobileDialog || !mobileDialog.hasAttribute('open')) return;
    mobileDialog.classList.remove('is-menu-ready');
    mobileOpenBtn?.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (typeof mobileDialog.close === 'function') {
        mobileDialog.close();
      } else {
        mobileDialog.removeAttribute('open');
      }
    }, prefersReducedMotion ? 0 : 180);
  }

  mobileOpenBtn?.addEventListener('click', openMobileMenu);
  mobileCloseBtn?.addEventListener('click', closeMobileMenu);
  mobileDialog?.addEventListener('click', (e) => {
    if (e.target === mobileDialog) closeMobileMenu();
    if (e.target.closest('a[href]')) closeMobileMenu();
  });
  mobileDialog?.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeMobileMenu();
  });

  /* 5. Ken Burns Fullscreen Hero Slider with WCAG Pause/Play Control */
  const kenburns = document.getElementById('ashade-kenburns');
  if (kenburns) {
    const slides = Array.from(kenburns.querySelectorAll('.ashade-kenburns__slide'));
    const toggleBtn = document.getElementById('ashade-slider-toggle');
    let activeIdx = 0;
    let isPaused = prefersReducedMotion;
    let timerId = null;

    function updateToggleButton() {
      if (!toggleBtn) return;
      const label = isPaused
        ? (isEN ? 'Play background slideshow' : 'Spustiť prezentáciu pozadia')
        : (isEN ? 'Pause background slideshow' : 'Pozastaviť prezentáciu pozadia');
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
      toggleBtn.innerHTML = isPaused
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
      kenburns.classList.toggle('is-paused', isPaused);
    }

    function nextSlide() {
      if (slides.length < 2) return;
      slides[activeIdx].classList.remove('is-active');
      activeIdx = (activeIdx + 1) % slides.length;
      slides[activeIdx].classList.add('is-active');
    }

    function startTimer() {
      stopTimer();
      if (!isPaused && slides.length > 1) {
        timerId = window.setInterval(nextSlide, 4600);
      }
    }

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    toggleBtn?.addEventListener('click', () => {
      isPaused = !isPaused;
      updateToggleButton();
      if (isPaused) stopTimer();
      else startTimer();
    });

    updateToggleButton();
    startTimer();
  }

  /* 6. Floating Language Switcher (.kk-lang-switcher) */
  const langSwitcher = document.querySelector('.kk-lang-switcher');
  const langBtn = langSwitcher?.querySelector('.kk-lang-switcher__btn');
  if (langSwitcher && langBtn) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langSwitcher.classList.toggle('is-open');
      langBtn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!langSwitcher.contains(e.target)) {
        langSwitcher.classList.remove('is-open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        langSwitcher.classList.remove('is-open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 7. Custom Ashade Dropdown Selects (.ashade-select-wrap) */
  const urlParams = new URLSearchParams(window.location.search);
  const preselectedVehicle = urlParams.get('limo') || urlParams.get('vozidlo');
  const preselectedPurpose = urlParams.get('ucel') || urlParams.get('purpose');

  document.querySelectorAll('.ashade-select-wrap').forEach((wrap) => {
    const select = wrap.querySelector('select');
    const trigger = wrap.querySelector('.ashade-select-trigger');
    const labelSpan = trigger?.querySelector('span');
    const list = wrap.querySelector('.ashade-select-list');
    if (!select || !trigger || !labelSpan || !list) return;

    if (preselectedVehicle && select.name === 'vehicle') {
      const match = Array.from(select.options).find((o) =>
        o.value.toLowerCase().includes(preselectedVehicle.toLowerCase())
      );
      if (match) select.value = match.value;
    }
    if (preselectedPurpose && select.name === 'purpose') {
      const match = Array.from(select.options).find((o) =>
        o.value.toLowerCase().includes(preselectedPurpose.toLowerCase())
      );
      if (match) select.value = match.value;
    }

    function renderOptions() {
      list.innerHTML = '';
      Array.from(select.options).forEach((opt, idx) => {
        const li = document.createElement('li');
        li.className = 'ashade-select-option' + (select.selectedIndex === idx ? ' is-selected' : '');
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(select.selectedIndex === idx));
        li.textContent = opt.textContent;
        li.addEventListener('click', () => {
          select.selectedIndex = idx;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          labelSpan.textContent = opt.textContent;
          wrap.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          renderOptions();
        });
        list.appendChild(li);
      });
      if (select.options[select.selectedIndex]) {
        labelSpan.textContent = select.options[select.selectedIndex].textContent;
      }
    }

    renderOptions();

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.ashade-select-wrap.is-open').forEach((other) => {
        if (other !== wrap) {
          other.classList.remove('is-open');
          other.querySelector('.ashade-select-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });
      const isOpen = wrap.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.ashade-select-wrap.is-open').forEach((wrap) => {
      wrap.classList.remove('is-open');
      wrap.querySelector('.ashade-select-trigger')?.setAttribute('aria-expanded', 'false');
    });
  });

  /* 8. Custom Dark & Gold Date-Time Picker (xdsoft-style) */
  document.querySelectorAll('.kk-dtp-wrap').forEach((wrap) => {
    const input = wrap.querySelector('input');
    const popover = wrap.querySelector('.kk-dtp-popover');
    if (!input || !popover) return;

    const months = isEN
      ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
      : ['Január', 'Február', 'Marec', 'Apríl', 'Máj', 'Jún', 'Júl', 'August', 'September', 'Október', 'November', 'December'];
    const weekdays = isEN
      ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
      : ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'];
    const hours = [
      '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
      '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'
    ];

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedDate = null;
    let selectedTime = '14:00';

    function formatValue() {
      if (!selectedDate) return;
      const dd = String(selectedDate.getDate()).padStart(2, '0');
      const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const yyyy = selectedDate.getFullYear();
      input.value = `${dd}.${mm}.${yyyy} ${selectedTime}`;
    }

    function renderPicker() {
      const firstDay = new Date(viewYear, viewMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      let html = `
        <div class="kk-dtp-header">
          <button type="button" class="kk-dtp-nav-btn" data-dtp-dir="-1" aria-label="${isEN ? 'Previous month' : 'Predchádzajúci mesiac'}">‹</button>
          <span class="kk-dtp-month">${months[viewMonth]} ${viewYear}</span>
          <button type="button" class="kk-dtp-nav-btn" data-dtp-dir="1" aria-label="${isEN ? 'Next month' : 'Nasledujúci mesiac'}">›</button>
        </div>
        <div class="kk-dtp-weekdays">${weekdays.map((w) => `<span>${w}</span>`).join('')}</div>
        <div class="kk-dtp-days">
      `;

      for (let i = 0; i < startOffset; i++) {
        html += '<span></span>';
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const cellDate = new Date(viewYear, viewMonth, d);
        const isPast = cellDate < today;
        const isSel =
          selectedDate &&
          selectedDate.getFullYear() === viewYear &&
          selectedDate.getMonth() === viewMonth &&
          selectedDate.getDate() === d;
        html += `<button type="button" class="kk-dtp-day${isSel ? ' is-selected' : ''}" data-day="${d}" ${isPast ? 'disabled' : ''}>${d}</button>`;
      }

      html += `</div>
        <span class="kk-dtp-times-label">${isEN ? 'Select pickup time' : 'Vyberte čas pristavenia'}</span>
        <div class="kk-dtp-times">
          ${hours.map((h) => `<button type="button" class="kk-dtp-time${selectedTime === h ? ' is-selected' : ''}" data-time="${h}">${h}</button>`).join('')}
        </div>
      `;

      popover.innerHTML = html;

      popover.querySelectorAll('[data-dtp-dir]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const dir = Number(btn.getAttribute('data-dtp-dir'));
          viewMonth += dir;
          if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
          if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
          renderPicker();
        });
      });

      popover.querySelectorAll('[data-day]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedDate = new Date(viewYear, viewMonth, Number(btn.getAttribute('data-day')));
          formatValue();
          renderPicker();
        });
      });

      popover.querySelectorAll('[data-time]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedTime = btn.getAttribute('data-time') || '14:00';
          if (!selectedDate) {
            selectedDate = new Date(today.getTime() + 86400000);
          }
          formatValue();
          wrap.classList.remove('is-open');
        });
      });
    }

    input.addEventListener('click', (e) => {
      e.stopPropagation();
      renderPicker();
      wrap.classList.toggle('is-open');
    });

    popover.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) wrap.classList.remove('is-open');
    });
  });

  /* 9. PhotoSwipe-Style Fullscreen Zoom Lightbox */
  const galleryItems = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const lightboxDialog = document.getElementById('kk-lightbox');
  if (galleryItems.length && lightboxDialog) {
    const lbImg = document.getElementById('kk-lightbox-img');
    const lbCaption = document.getElementById('kk-lightbox-caption');
    const lbCounter = document.getElementById('kk-lightbox-counter');
    const lbClose = document.getElementById('kk-lightbox-close');
    const lbZoom = document.getElementById('kk-lightbox-zoom');
    const lbPrev = document.getElementById('kk-lightbox-prev');
    const lbNext = document.getElementById('kk-lightbox-next');
    let currentIdx = 0;
    let touchStartX = 0;

    function showSlide(idx) {
      currentIdx = (idx + galleryItems.length) % galleryItems.length;
      const item = galleryItems[currentIdx];
      const src = item.getAttribute('data-lightbox-src') || '';
      const alt = item.getAttribute('data-lightbox-caption') || '';
      if (lbImg) {
        lbImg.classList.remove('is-zoomed');
        lbImg.src = src;
        lbImg.alt = alt;
      }
      if (lbCaption) lbCaption.textContent = alt;
      if (lbCounter) lbCounter.textContent = `${currentIdx + 1} / ${galleryItems.length}`;
      history.replaceState(null, '', `#gid=1&pid=${currentIdx + 1}`);
    }

    function openLightbox(idx) {
      showSlide(idx);
      if (typeof lightboxDialog.showModal === 'function') {
        lightboxDialog.showModal();
      } else {
        lightboxDialog.setAttribute('open', '');
      }
    }

    function closeLightbox() {
      if (typeof lightboxDialog.close === 'function') {
        lightboxDialog.close();
      } else {
        lightboxDialog.removeAttribute('open');
      }
      if (window.location.hash.startsWith('#gid=')) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
    });

    lbClose?.addEventListener('click', closeLightbox);
    lbPrev?.addEventListener('click', () => showSlide(currentIdx - 1));
    lbNext?.addEventListener('click', () => showSlide(currentIdx + 1));
    lbZoom?.addEventListener('click', () => lbImg?.classList.toggle('is-zoomed'));
    lbImg?.addEventListener('click', () => lbImg.classList.toggle('is-zoomed'));

    lightboxDialog.addEventListener('click', (e) => {
      if (e.target === lightboxDialog || e.target.classList.contains('kk-lightbox__stage')) {
        closeLightbox();
      }
    });

    lightboxDialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') showSlide(currentIdx - 1);
      if (e.key === 'ArrowRight') showSlide(currentIdx + 1);
    });

    lightboxDialog.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxDialog.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 45) {
        if (dx < 0) showSlide(currentIdx + 1);
        else showSlide(currentIdx - 1);
      }
    }, { passive: true });

    const hashMatch = window.location.hash.match(/pid=(\d+)/);
    if (hashMatch) {
      const pid = Number(hashMatch[1]) - 1;
      if (pid >= 0 && pid < galleryItems.length) openLightbox(pid);
    }
  }

  /* 10. Booking & Contact Form Handler (WhatsApp + Direct Phone Call) */
  document.querySelectorAll('form[data-kk-form]').forEach((form) => {
    const feedback = form.querySelector('.ashade-form-feedback');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formType = form.getAttribute('data-kk-form');
      const fd = new FormData(form);

      const lines = [];
      if (formType === 'reservation') {
        lines.push(isEN ? 'Hello Mr. Nemec (KK LIMO),' : 'Dobrý deň pán Nemec (KK LIMO),');
        lines.push(isEN ? 'I would like to inquire about a limousine booking (Price by agreement):' : 'mám záujem o nezáväznú rezerváciu limuzíny (Cena dohodou):');
        if (fd.get('company')) lines.push(`${isEN ? 'Company' : 'Firma'}: ${fd.get('company')}`);
        lines.push(`${isEN ? 'Contact person' : 'Kontaktná osoba'}: ${fd.get('name') || ''}`);
        lines.push(`${isEN ? 'Event location' : 'Miesto konania'}: ${fd.get('location') || ''}`);
        lines.push(`${isEN ? 'Phone' : 'Telefón'}: ${fd.get('phone') || ''}`);
        if (fd.get('email')) lines.push(`Email: ${fd.get('email')}`);
        if (fd.get('guests')) lines.push(`${isEN ? 'Guests' : 'Počet osôb'}: ${fd.get('guests')}`);
        lines.push(`${isEN ? 'Vehicle' : 'Limuzína'}: ${fd.get('vehicle') || ''}`);
        lines.push(`${isEN ? 'Occasion' : 'Účel'}: ${fd.get('purpose') || ''}`);
        lines.push(`${isEN ? 'Date & time' : 'Dátum a čas'}: ${fd.get('datetime') || ''}`);
        lines.push(`${isEN ? 'Hours' : 'Počet hodín'}: ${fd.get('hours') || ''}`);
        if (fd.get('message')) lines.push(`${isEN ? 'Special requests' : 'Špeciálne požiadavky'}: ${fd.get('message')}`);
      } else {
        lines.push(isEN ? 'Hello Mr. Nemec (KK LIMO),' : 'Dobrý deň pán Nemec (KK LIMO),');
        lines.push(`${isEN ? 'Name' : 'Meno'}: ${fd.get('name') || ''}`);
        lines.push(`${isEN ? 'Phone' : 'Telefón'}: ${fd.get('phone') || ''}`);
        if (fd.get('email')) lines.push(`Email: ${fd.get('email')}`);
        if (fd.get('message')) lines.push(`${isEN ? 'Message' : 'Správa'}: ${fd.get('message')}`);
      }

      const waUrl = `https://wa.me/421905171830?text=${encodeURIComponent(lines.join('\n'))}`;
      if (feedback) {
        feedback.classList.add('is-visible');
        feedback.innerHTML = isEN
          ? `Your inquiry is ready! Opening WhatsApp chat with <strong>Rudolf Nemec (+421 905 171 830)</strong> — or call immediately: <a href="tel:+421905171830" style="color:#ebd17a;font-weight:700;text-decoration:underline;">+421 905 171 830</a>.`
          : `Dopyt je pripravený! Otváram WhatsApp správu pre <strong>Rudolf Nemec (+421 905 171 830)</strong> — alebo zavolajte ihneď: <a href="tel:+421905171830" style="color:#ebd17a;font-weight:700;text-decoration:underline;">+421 905 171 830</a>.`;
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  });

  /* 11. Custom Magnetic Eased Circular Cursor (.ashade-cursor, Desktop > 1200px) */
  const cursor = document.getElementById('ashade-cursor');
  if (cursor && !prefersReducedMotion && window.matchMedia('(min-width: 1201px) and (pointer: fine)').matches) {
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        curX = targetX;
        curY = targetY;
        visible = true;
        cursor.classList.add('is-active');
      }
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, input, textarea, select, summary, [data-lightbox-src], .ashade-select-option');
      cursor.classList.toggle('is-hover', Boolean(interactive));
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      cursor.classList.remove('is-active');
    });

    function animateCursor() {
      if (visible) {
        curX += (targetX - curX) * 0.22;
        curY += (targetY - curY) * 0.22;
        cursor.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }
})();
