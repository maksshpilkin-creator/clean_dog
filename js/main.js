(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TELEGRAM = "https://t.me/devbymax";

  function initPreloader() {
    var loader = document.getElementById("site-loader");
    if (!loader) return;

    var startedAt = Date.now();
    var minVisible = prefersReducedMotion ? 0 : 650;
    var didHide = false;

    document.body.classList.add("is-loading");

    function hideLoader() {
      if (didHide) return;
      didHide = true;

      var elapsed = Date.now() - startedAt;
      var delay = Math.max(minVisible - elapsed, 0);

      window.setTimeout(function () {
        loader.classList.add("is-leaving");
        document.body.classList.remove("is-loading");

        window.setTimeout(function () {
          if (loader.parentNode) {
            loader.parentNode.removeChild(loader);
          }
        }, prefersReducedMotion ? 0 : 500);
      }, delay);
    }

    if (document.readyState === "complete") {
      hideLoader();
    } else {
      window.addEventListener("load", hideLoader, { once: true });
      window.setTimeout(hideLoader, 3500);
    }
  }

  function initCustomCursor() {
    var ring = document.getElementById("cursor-ring");
    var dot = document.getElementById("cursor-dot");
    if (!ring || !dot || prefersReducedMotion) return;

    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    var targetX = 0;
    var targetY = 0;
    var ringX = 0;
    var ringY = 0;
    var rafId = null;
    var isVisible = false;
    var hoverSelector = 'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor-hover]';

    document.body.classList.add("has-custom-cursor");

    function setVisible(visible) {
      if (isVisible === visible) return;
      isVisible = visible;
      ring.classList.toggle("is-visible", visible);
      dot.classList.toggle("is-visible", visible);
    }

    function setHovering(hovering) {
      ring.classList.toggle("is-hovering", hovering);
      dot.classList.toggle("is-hovering", hovering);
    }

    function render() {
      ringX += (targetX - ringX) * 0.1;
      ringY += (targetY - ringY) * 0.1;

      dot.style.transform = "translate3d(" + targetX + "px, " + targetY + "px, 0) translate(-50%, -50%)";
      ring.style.transform = "translate3d(" + ringX + "px, " + ringY + "px, 0) translate(-50%, -50%)";

      rafId = window.requestAnimationFrame(render);
    }

    function onMouseMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      setHovering(!!e.target.closest(hoverSelector));
    }

    function onMouseLeave() {
      setVisible(false);
    }

    function onMouseEnter() {
      setVisible(true);
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    rafId = window.requestAnimationFrame(render);

    window.addEventListener("pagehide", function () {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  }

  function initHeaderScroll() {
    var header = document.getElementById("header");
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 20) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initHeaderAnchorOffset() {
    var header = document.getElementById("header");
    if (!header) return;

    var resizeTimer = null;

    function applyHeaderHeight() {
      var h = header.offsetHeight + "px";
      document.documentElement.style.setProperty("--header-h", h);
      document.body.style.setProperty("--header-h", h);
    }

    applyHeaderHeight();

    function onResize() {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeTimer = null;
        applyHeaderHeight();
      }, 200);
    }

    window.addEventListener("resize", onResize, { passive: true });
  }

  function initScrollReveal() {
    if (prefersReducedMotion) return;

    var staggerParents = document.querySelectorAll("[data-reveal-stagger]");
    var singleReveal = Array.prototype.slice
      .call(document.querySelectorAll("[data-reveal]"))
      .filter(function (el) {
        return !el.closest("[data-reveal-stagger]");
      });

    if (!staggerParents.length && !singleReveal.length) return;

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;

    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      /* from() reads "to" values from computed style; CSS already sets opacity:0, so from(0→0) never reveals. Use fromTo with explicit end state. */
      var hidden = { autoAlpha: 0, y: 24 };
      var shown = {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      };

      var stCommon = {
        start: "top 85%",
        once: true
      };

      staggerParents.forEach(function (parent) {
        var kids = Array.prototype.filter.call(parent.children, function (node) {
          return node.nodeType === 1;
        });
        if (!kids.length) return;
        gsap.fromTo(
          kids,
          hidden,
          Object.assign({}, shown, {
            stagger: 0.1,
            scrollTrigger: Object.assign({ trigger: parent }, stCommon)
          })
        );
      });

      singleReveal.forEach(function (el) {
        gsap.fromTo(
          el,
          hidden,
          Object.assign({}, shown, {
            scrollTrigger: Object.assign({ trigger: el }, stCommon)
          })
        );
      });

      ScrollTrigger.refresh();

      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    staggerParents.forEach(function (parent) {
      observer.observe(parent);
    });
    singleReveal.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initHeroParallax() {
    if (prefersReducedMotion) return;

    var hero = document.getElementById("hero");
    var photo = hero && hero.querySelector(".hero__photo");
    if (!hero || !photo) return;

    var maxShift = 40;
    var rafPending = false;

    function applyTranslate() {
      var heroTop = hero.offsetTop;
      var heroHeight = Math.max(hero.offsetHeight, 1);
      var scrollY = window.scrollY;
      var p = (scrollY - heroTop) / heroHeight;
      if (p < 0) p = 0;
      else if (p > 1) p = 1;
      var ty = -maxShift * p;
      photo.style.transform = "translateY(" + ty + "px)";
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          applyTranslate();
        });
      }
    }

    applyTranslate();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initMobileMenu() {
    var burger = document.getElementById("burger");
    var menu = document.getElementById("mobile-menu");
    if (!burger || !menu) return;

    var focusableSelector = 'a[href], button:not([disabled])';
    var lastFocus = null;

    function getFocusables() {
      return Array.prototype.slice.call(menu.querySelectorAll(focusableSelector)).filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
      });
    }

    function onDocumentKeydown(e) {
      if (!menu.classList.contains("is-open")) return;

      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }

      if (e.key !== "Tab") return;

      var items = getFocusables();
      if (items.length === 0) return;

      var first = items[0];
      var last = items[items.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
      menu.setAttribute("aria-hidden", open ? "false" : "true");

      if (open) {
        lastFocus = document.activeElement;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onDocumentKeydown);
        var items = getFocusables();
        if (items.length) {
          items[0].focus();
        }
      } else {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onDocumentKeydown);
        if (lastFocus && typeof lastFocus.focus === "function") {
          lastFocus.focus();
        } else {
          burger.focus();
        }
        lastFocus = null;
      }
    }

    burger.addEventListener("click", function () {
      setOpen(!menu.classList.contains("is-open"));
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        var href = link.getAttribute("href") || "";
        if (href.charAt(0) === "#") {
          document.body.style.overflow = "";
        }
        setOpen(false);
      });
    });
  }

  function initBeforeAfter() {
    var frame = document.getElementById("ba-frame");
    var handle = document.getElementById("ba-handle");
    if (!frame || !handle) return;

    var lastPct = 50;

    handle.setAttribute("role", "slider");
    handle.setAttribute("aria-valuemin", "0");
    handle.setAttribute("aria-valuemax", "100");
    handle.setAttribute("aria-orientation", "horizontal");
    handle.setAttribute("aria-valuenow", "50");
    handle.setAttribute(
      "aria-label",
      "Разделитель до и после. Стрелки влево и вправо сдвигают линию на 5%, Home и End — в крайнее положение."
    );

    function syncBaAria() {
      handle.setAttribute("aria-valuenow", String(Math.round(lastPct)));
    }

    function setPct(pct) {
      lastPct = Math.max(0, Math.min(100, pct));
      frame.style.setProperty("--ba-pct", lastPct + "%");
      frame.classList.remove("is-smooth");
      syncBaAria();
    }

    function ratioFromClientX(clientX) {
      var rect = frame.getBoundingClientRect();
      if (rect.width <= 0) return 50;
      return ((clientX - rect.left) / rect.width) * 100;
    }

    function nearestSnap(p) {
      var snaps = [0, 50, 100];
      var best = snaps[0];
      var bestD = Math.abs(p - best);
      for (var i = 1; i < snaps.length; i++) {
        var d = Math.abs(p - snaps[i]);
        if (d < bestD) {
          bestD = d;
          best = snaps[i];
        }
      }
      return best;
    }

    var dragging = false;
    var captureId = null;

    function onPointerDown(e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      captureId = e.pointerId;
      frame.classList.remove("is-smooth");
      try {
        frame.setPointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
      lastPct = ratioFromClientX(e.clientX);
      setPct(lastPct);
    }

    function onPointerMove(e) {
      if (!dragging || e.pointerId !== captureId) return;
      lastPct = ratioFromClientX(e.clientX);
      setPct(lastPct);
    }

    function endDrag(e) {
      if (!dragging) return;
      if (e.pointerId !== captureId) return;
      dragging = false;
      captureId = null;
      try {
        frame.releasePointerCapture(e.pointerId);
      } catch (err2) {
        /* ignore */
      }

      var snap = nearestSnap(lastPct);
      if (prefersReducedMotion) {
        setPct(snap);
      } else {
        frame.classList.add("is-smooth");
        requestAnimationFrame(function () {
          frame.style.setProperty("--ba-pct", snap + "%");
          lastPct = snap;
          syncBaAria();
          window.setTimeout(function () {
            frame.classList.remove("is-smooth");
          }, 280);
        });
      }
    }

    frame.addEventListener("pointerdown", onPointerDown);
    frame.addEventListener("pointermove", onPointerMove);
    frame.addEventListener("pointerup", endDrag);
    frame.addEventListener("pointercancel", endDrag);

    handle.addEventListener("keydown", function (e) {
      var k = e.key;
      if (k === "ArrowLeft" || k === "Left") {
        e.preventDefault();
        setPct(lastPct - 5);
        return;
      }
      if (k === "ArrowRight" || k === "Right") {
        e.preventDefault();
        setPct(lastPct + 5);
        return;
      }
      if (k === "Home") {
        e.preventDefault();
        setPct(0);
        return;
      }
      if (k === "End") {
        e.preventDefault();
        setPct(100);
      }
    });
  }

  function monthLabel(year, month) {
    var names = [
      "Январь",
      "Февраль",
      "Март",
      "Апрель",
      "Май",
      "Июнь",
      "Июль",
      "Август",
      "Сентябрь",
      "Октябрь",
      "Ноябрь",
      "Декабрь"
    ];
    return names[month] + " " + year;
  }

  function daysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  function initShowcaseBooking() {
    var labelEl = document.getElementById("cal-label");
    var daysEl = document.getElementById("cal-days");
    var prevBtn = document.getElementById("cal-prev");
    var nextBtn = document.getElementById("cal-next");
    var form = document.getElementById("booking-form");
    var nameIn = document.getElementById("bf-name");
    var phoneIn = document.getElementById("bf-phone");
    var serviceSel = document.getElementById("bf-service");
    var submitBtn = document.getElementById("bf-submit");
    var statusEl = document.getElementById("booking-form-status");
    if (!labelEl || !daysEl || !prevBtn || !nextBtn || !form || !nameIn || !phoneIn || !serviceSel || !submitBtn) {
      return;
    }

    var nameField = nameIn.closest(".booking-field");
    var phoneField = phoneIn.closest(".booking-field");
    var serviceField = serviceSel.closest(".booking-field");
    var slotsField = form.querySelector(".booking-field--slots");

    var touched = {
      name: false,
      phone: false,
      service: false,
      slots: false
    };

    var submitBtnDefaultLabel = (submitBtn.textContent && submitBtn.textContent.trim()) || "Записаться";

    var pills = form.querySelectorAll(".slot-pill");

    function getPhoneDigits() {
      var d = (phoneIn.value || "").replace(/\D/g, "");
      if (d.charAt(0) === "8") {
        d = "7" + d.slice(1);
      }
      if (d.length > 0 && d.charAt(0) !== "7") {
        d = "7" + d;
      }
      if (d.length > 11) {
        d = d.slice(0, 11);
      }
      return d;
    }

    function formatPhoneFromDigits(d) {
      if (!d || d.length === 0) {
        return "";
      }
      var nat = d.slice(1);
      var a = nat.slice(0, 3);
      if (nat.length === 0) {
        return "+7 (";
      }
      if (nat.length <= 3) {
        return "+7 (" + a;
      }
      var b = nat.slice(3, 6);
      var out = "+7 (" + a + ") " + b;
      if (nat.length <= 6) {
        return out;
      }
      var c = nat.slice(6, 8);
      out += "-" + c;
      if (nat.length <= 8) {
        return out;
      }
      return out + "-" + nat.slice(8, 10);
    }

    function applyPhoneMaskFromInput() {
      var d = getPhoneDigits();
      phoneIn.value = formatPhoneFromDigits(d);
    }

    function setFieldError(wrapper, show) {
      if (!wrapper) return;
      wrapper.classList.toggle("booking-field--error", !!show);
    }

    var now = new Date();
    var TODAY = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var MIN_VIEW_YEAR = TODAY.getFullYear();
    var MIN_VIEW_MONTH = TODAY.getMonth();
    var state = {
      year: TODAY.getFullYear(),
      month: TODAY.getMonth(),
      selected: TODAY.getDate()
    };

    var monthNamesGenitive = [
      "января",
      "февраля",
      "марта",
      "апреля",
      "мая",
      "июня",
      "июля",
      "августа",
      "сентября",
      "октября",
      "ноября",
      "декабря"
    ];

    function isPrevDisabled() {
      if (state.year < MIN_VIEW_YEAR) return true;
      if (state.year > MIN_VIEW_YEAR) return false;
      return state.month <= MIN_VIEW_MONTH;
    }

    function isPastDay(y, m, day) {
      var cell = new Date(y, m, day);
      cell.setHours(0, 0, 0, 0);
      var t0 = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
      return cell < t0;
    }

    function datePhraseForMessage() {
      return (
        state.selected + " " + monthNamesGenitive[state.month] + " " + state.year
      );
    }

    function updateSubmitEnabled() {
      var nameOk = nameIn.value.trim().length > 0;
      var phoneOk = getPhoneDigits().length === 11;
      var svcOk = serviceSel.value && serviceSel.value.length > 0;
      var slotOk = !!form.querySelector(".slot-pill.is-active");
      var dayOk =
        state.selected > 0 && !isPastDay(state.year, state.month, state.selected);
      var ok = nameOk && phoneOk && svcOk && slotOk && dayOk;
      submitBtn.disabled = !ok;
      submitBtn.setAttribute("aria-disabled", ok ? "false" : "true");
    }

    function syncSlotPillPressed() {
      pills.forEach(function (p) {
        p.setAttribute("aria-pressed", p.classList.contains("is-active") ? "true" : "false");
      });
    }

    function render() {
      var y = state.year;
      var m = state.month;
      var dim = daysInMonth(y, m);
      if (state.selected > dim) {
        state.selected = dim;
      }
      labelEl.textContent = monthLabel(y, m);
      prevBtn.disabled = isPrevDisabled();

      daysEl.innerHTML = "";
      var first = new Date(y, m, 1);
      var lead = mondayFirstWeekday(first);
      var total = daysInMonth(y, m);
      var isThisMonth = TODAY.getFullYear() === y && TODAY.getMonth() === m;

      for (var i = 0; i < lead; i++) {
        var empty = document.createElement("span");
        empty.className = "calendar__day is-empty";
        empty.setAttribute("aria-hidden", "true");
        daysEl.appendChild(empty);
      }

      for (var day = 1; day <= total; day++) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "calendar__day";
        btn.textContent = String(day);
        btn.dataset.day = String(day);

        if (isPastDay(y, m, day)) {
          btn.classList.add("is-muted");
          btn.disabled = true;
          btn.setAttribute("aria-label", day + " " + monthNamesGenitive[m] + ", недоступно");
        } else {
          btn.setAttribute("aria-label", day + " " + monthNamesGenitive[m] + ", выбрать день");
        }

        if (isThisMonth && day === TODAY.getDate()) {
          btn.classList.add("is-today");
        }

        if (day === state.selected) {
          btn.classList.add("is-selected");
        }

        btn.addEventListener(
          "click",
          (function (d) {
            return function () {
              state.selected = d;
              render();
            };
          })(day)
        );

        daysEl.appendChild(btn);
      }

      var cells = lead + total;
      var tail = (7 - (cells % 7)) % 7;
      for (var t = 0; t < tail; t++) {
        var pad = document.createElement("span");
        pad.className = "calendar__day is-empty";
        pad.setAttribute("aria-hidden", "true");
        daysEl.appendChild(pad);
      }

      updateSubmitEnabled();
    }

    function mondayFirstWeekday(date) {
      var d = date.getDay();
      return (d + 6) % 7;
    }

    prevBtn.addEventListener("click", function () {
      if (isPrevDisabled()) return;
      if (state.month === 0) {
        state.month = 11;
        state.year -= 1;
      } else {
        state.month -= 1;
      }
      render();
    });

    nextBtn.addEventListener("click", function () {
      if (state.month === 11) {
        state.month = 0;
        state.year += 1;
      } else {
        state.month += 1;
      }
      render();
    });

    syncSlotPillPressed();
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        touched.slots = true;
        pills.forEach(function (p) {
          p.classList.remove("is-active");
        });
        pill.classList.add("is-active");
        syncSlotPillPressed();
        setFieldError(slotsField, false);
        updateSubmitEnabled();
      });
    });

    function onFormInput(e) {
      if (e.target === nameIn) {
        touched.name = true;
        if (nameIn.value.trim()) {
          setFieldError(nameField, false);
        }
      }
      if (e.target === phoneIn) {
        touched.phone = true;
        applyPhoneMaskFromInput();
        if (getPhoneDigits().length === 11) {
          setFieldError(phoneField, false);
        }
      }
      updateSubmitEnabled();
    }

    function onFormChange(e) {
      if (e.target === serviceSel) {
        touched.service = true;
        if (serviceSel.value) {
          setFieldError(serviceField, false);
        }
      }
      updateSubmitEnabled();
    }

    form.addEventListener("input", onFormInput);
    form.addEventListener("change", onFormChange);

    nameIn.addEventListener("blur", function () {
      if (!touched.name) return;
      if (!nameIn.value.trim()) {
        setFieldError(nameField, true);
      }
    });

    phoneIn.addEventListener("blur", function () {
      if (!touched.phone) return;
      if (getPhoneDigits().length !== 11) {
        setFieldError(phoneField, true);
      }
    });

    phoneIn.addEventListener("focus", function () {
      if (!phoneIn.value || phoneIn.value.trim() === "") {
        phoneIn.value = "+7 (";
        requestAnimationFrame(function () {
          var len = phoneIn.value.length;
          phoneIn.setSelectionRange(len, len);
        });
      }
    });

    phoneIn.addEventListener("paste", function (e) {
      e.preventDefault();
      var text = (e.clipboardData || window.clipboardData).getData("text") || "";
      var d = text.replace(/\D/g, "");
      if (d.charAt(0) === "8") {
        d = "7" + d.slice(1);
      }
      if (d.length > 0 && d.charAt(0) !== "7") {
        d = "7" + d;
      }
      if (d.length > 11) {
        d = d.slice(0, 11);
      }
      phoneIn.value = formatPhoneFromDigits(d);
      touched.phone = true;
      if (getPhoneDigits().length === 11) {
        setFieldError(phoneField, false);
      }
      updateSubmitEnabled();
    });

    serviceSel.addEventListener("focus", function () {
      touched.service = true;
    });

    serviceSel.addEventListener("blur", function () {
      if (!touched.service) return;
      if (!serviceSel.value) {
        setFieldError(serviceField, true);
      }
    });

    if (slotsField) {
      slotsField.addEventListener("focusin", function () {
        touched.slots = true;
      });
      slotsField.addEventListener("focusout", function (e) {
        if (!touched.slots) return;
        if (slotsField.contains(e.relatedTarget)) return;
        if (!form.querySelector(".slot-pill.is-active")) {
          setFieldError(slotsField, true);
        }
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      updateSubmitEnabled();
      if (submitBtn.disabled) return;

      var name = nameIn.value.trim();
      var phone = phoneIn.value.trim();
      var opt = serviceSel.options[serviceSel.selectedIndex];
      var serviceLabel =
        opt && opt.textContent ? opt.textContent.replace(/\s+/g, " ").trim() : (serviceSel.value || "").trim();
      var slot = form.querySelector(".slot-pill.is-active");
      var time = slot ? (slot.getAttribute("data-time") || "").trim() : "";

      var detailParts = [serviceLabel, datePhraseForMessage(), time].filter(function (s) {
        return s && String(s).trim().length > 0;
      });
      var message =
        "Здравствуйте! Хочу записаться: " +
        detailParts.join(", ") +
        ". Имя: " +
        name +
        ", тел: " +
        phone +
        ".";

      window.open(TELEGRAM + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");

      submitBtn.textContent = "Открываем Telegram…";
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.disabled = true;

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = "Открываем Telegram…";
      }

      window.setTimeout(function () {
        if (statusEl) {
          statusEl.textContent =
            "Готово: открыли Telegram в новой вкладке. Если окно не появилось, разрешите всплывающие окна. Форма ниже очищена — можно отправить ещё одну заявку.";
        }
      }, 450);

      window.setTimeout(function () {
        nameIn.value = "";
        phoneIn.value = "";
        serviceSel.selectedIndex = 0;
        pills.forEach(function (p) {
          p.classList.remove("is-active");
        });
        syncSlotPillPressed();
        state.year = TODAY.getFullYear();
        state.month = TODAY.getMonth();
        state.selected = TODAY.getDate();
        render();
        if (statusEl) {
          statusEl.hidden = true;
          statusEl.textContent = "";
        }
        submitBtn.textContent = submitBtnDefaultLabel;
        submitBtn.removeAttribute("aria-busy");
        setFieldError(nameField, false);
        setFieldError(phoneField, false);
        setFieldError(serviceField, false);
        setFieldError(slotsField, false);
        updateSubmitEnabled();
      }, 4200);
    });

    render();
  }

  function initNavScrollSpy() {
    var SECTION_IDS = ["breeds", "pricing", "showcase", "masters", "reviews"];
    var sections = [];
    var intersecting = {};

    SECTION_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        sections.push(el);
        intersecting[id] = false;
      }
    });
    if (!sections.length) return;

    var desktopNav = document.getElementById("site-nav");
    var mobileNav = document.querySelector(".mobile-menu__list");

    function allSpyLinks() {
      var out = [];
      SECTION_IDS.forEach(function (id) {
        if (desktopNav) {
          var d = desktopNav.querySelector('a[href="#' + id + '"]');
          if (d) out.push(d);
        }
        if (mobileNav) {
          var m = mobileNav.querySelector('a[href="#' + id + '"]');
          if (m) out.push(m);
        }
      });
      return out;
    }

    function applyActive(activeId) {
      allSpyLinks().forEach(function (a) {
        a.classList.remove("is-active");
      });
      if (!activeId) return;
      if (desktopNav) {
        var da = desktopNav.querySelector('a[href="#' + activeId + '"]');
        if (da) da.classList.add("is-active");
      }
      if (mobileNav) {
        var ma = mobileNav.querySelector('a[href="#' + activeId + '"]');
        if (ma) ma.classList.add("is-active");
      }
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var id = entry.target.id;
          if (Object.prototype.hasOwnProperty.call(intersecting, id)) {
            intersecting[id] = entry.isIntersecting;
          }
        });
        var activeId = null;
        SECTION_IDS.forEach(function (id) {
          if (intersecting[id]) activeId = id;
        });
        applyActive(activeId);
      },
      { root: null, rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  function getDisplayInitialsFromNameText(text) {
    if (!text || typeof text !== "string") return "?";
    var words = text.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "?";
    function firstUpper(ch) {
      if (!ch) return "";
      return ch.toUpperCase();
    }
    if (words.length >= 2) {
      return firstUpper(words[0].charAt(0)) + firstUpper(words[1].charAt(0));
    }
    return firstUpper(words[0].charAt(0)) || "?";
  }

  function initImageErrorFallback() {
    var imgs = document.querySelectorAll(".master-avatar, .review-card__avatar");
    var modClasses = ["avatar-fallback--a", "avatar-fallback--b", "avatar-fallback--c"];

    imgs.forEach(function (img, index) {
      img.addEventListener(
        "error",
        function onImgError() {
          img.removeEventListener("error", onImgError);
          var masterItem = img.closest(".master-item");
          var reviewCard = img.closest(".review-card");
          var nameEl =
            (masterItem && masterItem.querySelector(".master-item__name")) ||
            (reviewCard && reviewCard.querySelector(".review-card__name"));
          var initials = getDisplayInitialsFromNameText(nameEl ? nameEl.textContent : "");
          var span = document.createElement("span");
          span.className = "avatar-fallback " + modClasses[index % 3];
          span.setAttribute("data-initials", initials);
          span.textContent = initials;
          img.replaceWith(span);
        },
        { once: true }
      );
    });
  }

  function initReviewsCarousel() {
    var viewport = document.querySelector(".reviews__viewport");
    var track = document.getElementById("reviews-track");
    if (!viewport || !track) return;

    var cards = track.querySelectorAll(".review-card");
    var prev = document.getElementById("reviews-prev");
    var next = document.getElementById("reviews-next");
    if (!cards.length || !prev || !next) return;

    var mq = window.matchMedia("(min-width: 1100px)");
    var gap = 20;
    var currentIndex = 0;
    var touchStartX = null;
    var resizeTimer = null;

    function isDesktop() {
      return mq.matches;
    }

    function syncSlideVar() {
      if (isDesktop()) {
        viewport.style.removeProperty("--reviews-slide");
      } else {
        viewport.style.setProperty("--reviews-slide", viewport.offsetWidth + "px");
      }
    }

    function applyTransform() {
      if (isDesktop()) {
        track.style.transform = "translateX(0)";
        currentIndex = 0;
      } else {
        var step = viewport.offsetWidth + gap;
        track.style.transform = "translateX(" + -currentIndex * step + "px)";
      }
      updateArrows();
    }

    function updateArrows() {
      if (isDesktop()) {
        prev.classList.add("is-disabled");
        next.classList.add("is-disabled");
        return;
      }
      prev.classList.toggle("is-disabled", currentIndex <= 0);
      next.classList.toggle("is-disabled", currentIndex >= cards.length - 1);
    }

    function onResize() {
      syncSlideVar();
      if (isDesktop()) {
        currentIndex = 0;
      } else {
        currentIndex = Math.min(currentIndex, cards.length - 1);
        currentIndex = Math.max(0, currentIndex);
      }
      applyTransform();
    }

    function scheduleResize() {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resizeTimer = null;
        onResize();
      }, 100);
    }

    prev.addEventListener("click", function () {
      if (isDesktop()) return;
      if (currentIndex <= 0) return;
      currentIndex -= 1;
      applyTransform();
    });

    next.addEventListener("click", function () {
      if (isDesktop()) return;
      if (currentIndex >= cards.length - 1) return;
      currentIndex += 1;
      applyTransform();
    });

    viewport.addEventListener(
      "touchstart",
      function (e) {
        if (isDesktop()) return;
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchend",
      function (e) {
        if (isDesktop() || touchStartX === null) return;
        var endX = e.changedTouches[0].clientX;
        var delta = touchStartX - endX;
        touchStartX = null;
        if (delta > 50) {
          if (currentIndex < cards.length - 1) {
            currentIndex += 1;
            applyTransform();
          }
        } else if (delta < -50) {
          if (currentIndex > 0) {
            currentIndex -= 1;
            applyTransform();
          }
        }
      },
      { passive: true }
    );

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onResize);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(onResize);
    }
    window.addEventListener("resize", scheduleResize, { passive: true });

    syncSlideVar();
    applyTransform();
  }

  function initCountUp() {
    var nodes = document.querySelectorAll(".count-up");
    if (!nodes.length) return;

    function formatCountValue(n) {
      var v = Math.floor(n);
      if (v > 999) {
        return new Intl.NumberFormat("ru-RU").format(v);
      }
      return String(v);
    }

    function setDone(el, target) {
      el.textContent = formatCountValue(target);
      el.setAttribute("data-count-done", "true");
    }

    if (prefersReducedMotion) {
      nodes.forEach(function (el) {
        var target = parseInt(el.getAttribute("data-target"), 10);
        if (isNaN(target)) return;
        setDone(el, target);
      });
      return;
    }

    function runCount(el, target, duration) {
      var startTs = null;
      function step(ts) {
        if (startTs === null) startTs = ts;
        var raw = (ts - startTs) / duration;
        var t = raw >= 1 ? 1 : raw;
        var eased = 1 - Math.pow(1 - t, 3);
        var current = Math.round(target * eased);
        el.textContent = formatCountValue(current);
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = formatCountValue(target);
        }
      }
      requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) return;
          var el = entry.target;
          if (el.getAttribute("data-count-done")) return;
          var target = parseInt(el.getAttribute("data-target"), 10);
          if (isNaN(target)) return;
          var duration = parseInt(el.getAttribute("data-duration"), 10) || 1400;
          el.setAttribute("data-count-done", "true");
          obs.unobserve(el);
          runCount(el, target, duration);
        });
      },
      { threshold: 0.5 }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initBreedsModal() {
    var openBtn = document.getElementById("open-breeds-modal");
    var modal = document.getElementById("breeds-modal");
    if (!openBtn || !modal) return;

    var panel = modal.querySelector(".breeds-modal__panel");
    var closeBtns = modal.querySelectorAll("[data-breeds-modal-close]");
    var lastFocus = null;

    function setOpen(open) {
      modal.classList.toggle("is-open", open);
      modal.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.classList.toggle("breeds-modal-open", open);

      if (open) {
        lastFocus = document.activeElement;
        document.addEventListener("keydown", onKeydown);
        if (panel) {
          panel.focus();
        }
      } else {
        document.removeEventListener("keydown", onKeydown);
        if (lastFocus && typeof lastFocus.focus === "function") {
          lastFocus.focus();
        }
      }
    }

    function onKeydown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    }

    openBtn.addEventListener("click", function () {
      setOpen(true);
    });

    closeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setOpen(false);
      });
    });
  }

  function init() {
    initPreloader();
    initCustomCursor();
    initHeaderScroll();
    initHeaderAnchorOffset();
    initScrollReveal();
    initHeroParallax();
    initMobileMenu();
    initNavScrollSpy();
    initBeforeAfter();
    initShowcaseBooking();
    initImageErrorFallback();
    initReviewsCarousel();
    initCountUp();
    initBreedsModal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
