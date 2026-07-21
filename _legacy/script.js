/* ============================================================
   SHANTHI SOCIAL SERVICES — PREMIUM INTERACTION CONTROLLER
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initHeroSlideshow();
  initHistoryTimeline();
  initSavingsCalculator();
  initBloodChecker();
  initInquiryForm();
  initCareerForm();
  initContactForm();
  initScrollAnimations();
  initCountUpStats();
});

/* ── 1. HEADER: Scroll + Mobile Menu (Sakthi Style) ──────── */
function initHeader() {
  const header       = document.getElementById("siteHeader");
  const menuToggle   = document.getElementById("menuToggle");
  const mobileMenu   = document.getElementById("mobileMenu");
  const mobileClose  = document.getElementById("mobileClose");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const backToTop    = document.getElementById("backToTop");

  if (!header) return;

  function openMobileMenu() {
    mobileMenu?.classList.add("menu-on");
    mobileOverlay?.classList.add("active");
    menuToggle?.classList.add("open");
    menuToggle?.setAttribute("aria-expanded", "true");
    mobileMenu?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    mobileMenu?.classList.remove("menu-on");
    mobileOverlay?.classList.remove("active");
    menuToggle?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    mobileMenu?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Scroll effects — shrink header on scroll
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 50);
    header.classList.toggle("sticky-on", y > 50);
    if (backToTop) backToTop.classList.toggle("visible", y > 400);

    // ScrollSpy (homepage only)
    const page = window.location.pathname.split("/").pop();
    const isHome = !page || page === "index.html";
    if (isHome) {
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach(s => {
        if (y >= s.offsetTop - 120) current = s.id;
      });
      document.querySelectorAll(".nav-link").forEach(l => {
        l.classList.remove("active");
        const href = l.getAttribute("href");
        if (href === `#${current}` || href === `index.html#${current}`) {
          l.classList.add("active");
        }
      });
      if (!current) {
        document.querySelector('.nav-link[href="index.html"]')?.classList.add("active");
      }
    }
  });

  // Mobile menu toggle
  menuToggle?.addEventListener("click", () => {
    if (mobileMenu?.classList.contains("menu-on")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileClose?.addEventListener("click", closeMobileMenu);
  mobileOverlay?.addEventListener("click", closeMobileMenu);

  // Close on nav click (mobile drawer links)
  mobileMenu?.querySelectorAll("a").forEach(l => {
    l.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) closeMobileMenu();
  });

  // Close on desktop nav click (for anchor links)
  document.querySelectorAll(".nav-link").forEach(l => {
    l.addEventListener("click", () => {
      if (window.innerWidth <= 991) closeMobileMenu();
    });
  });

  // Back to top
  if (backToTop) {
    backToTop.addEventListener("click", e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ── 2. HERO SLIDESHOW (Redesigned with custom Banner Slider) ── */
function initHeroSlideshow() {
  const slides = document.querySelectorAll("#bannerSlider .single-banner");
  const dots = document.querySelectorAll("#bannerSlider .banner-dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  if (!slides.length || !dots.length) return;

  let current = 0;
  let timer = null;

  function goTo(n) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    
    current = n;
    
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function startAuto() {
    timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 2000);
  }

  function resetAuto() {
    clearInterval(timer);
    startAuto();
  }

  // Hook dots clicks
  dots.forEach((d, i) => {
    d.addEventListener("click", () => {
      goTo(i);
      resetAuto();
    });
  });

  // Hook prev/next arrows
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goTo((current - 1 + slides.length) % slides.length);
      resetAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goTo((current + 1) % slides.length);
      resetAuto();
    });
  }

  startAuto();
}

/* ── 2.1. HISTORY TIMELINE switcher ──────────────────────── */
function initHistoryTimeline() {
  const tabs = document.querySelectorAll("#timelineTabBtns a");
  const progress = document.getElementById("timelinProgess");
  const panes = document.querySelectorAll("#timelineTabContent .tab-pane");

  if (!tabs.length || !panes.length) return;

  // Initialize line progress for the first tab (0%)
  if (progress) progress.style.width = "0%";

  tabs.forEach(tab => {
    tab.addEventListener("click", e => {
      e.preventDefault();

      // Deactivate all button wrappers
      tabs.forEach(t => t.parentElement.classList.remove("list-active"));
      // Activate clicked button wrapper
      tab.parentElement.classList.add("list-active");

      // Update progress bar width dynamically
      const pct = tab.getAttribute("data-pct") || "0";
      if (progress) progress.style.width = `${pct}%`;

      // Hide all panes
      panes.forEach(pane => {
        pane.classList.remove("active", "show");
      });

      // Show target tab pane
      const targetId = tab.getAttribute("href");
      const targetPane = document.querySelector(targetId);
      if (targetPane) {
        targetPane.classList.add("active", "show");
      }
    });
  });
}

/* ── 3. SAVINGS CALCULATOR ───────────────────────────────── */
function initSavingsCalculator() {
  const mriSlider      = document.getElementById("mriCount");
  const dialysisSlider = document.getElementById("dialysisCount");
  const pharmacySlider = document.getElementById("pharmacyBill");
  const mealsSlider    = document.getElementById("mealsCount");

  if (!mriSlider) return;

  const mriVal      = document.getElementById("mriVal");
  const dialysisVal = document.getElementById("dialysisVal");
  const pharmacyVal = document.getElementById("pharmacyVal");
  const mealsVal    = document.getElementById("mealsVal");
  const marketEl    = document.getElementById("marketCost");
  const sssEl       = document.getElementById("sssCost");
  const savedEl     = document.getElementById("totalSaved");
  const pctEl       = document.getElementById("savedPct");

  const RATES = {
    mri:              { sss: 3000,  market: 6500 },
    dialysis:         { sss: 300,   market: 2500 },
    pharmacyDiscount: 0.20,
    meals:            { sss: 23,    market: 70 }
  };

  const fmt = n => `₹${n.toLocaleString("en-IN")}`;

  function update() {
    const mri      = +mriSlider.value;
    const dialysis = +dialysisSlider.value;
    const pharma   = +pharmacySlider.value;
    const meals    = +mealsSlider.value;

    if (mriVal)      mriVal.textContent      = mri      === 1 ? "1 Scan"    : `${mri} Scans`;
    if (dialysisVal) dialysisVal.textContent  = dialysis === 1 ? "1 Session" : `${dialysis} Sessions`;
    if (pharmacyVal) pharmacyVal.textContent  = fmt(pharma) + "/mo";
    if (mealsVal)    mealsVal.textContent     = meals    === 1 ? "1 Meal"    : `${meals} Meals`;

    const marketTotal = (mri * RATES.mri.market)
                      + (dialysis * RATES.dialysis.market)
                      + (pharma * 12)
                      + (meals * RATES.meals.market * 12);

    const sssTotal    = (mri * RATES.mri.sss)
                      + (dialysis * RATES.dialysis.sss)
                      + (pharma * (1 - RATES.pharmacyDiscount) * 12)
                      + (meals * RATES.meals.sss * 12);

    const saved = marketTotal - sssTotal;
    const pct   = marketTotal > 0 ? Math.round((saved / marketTotal) * 100) : 0;

    if (marketEl) marketEl.textContent = fmt(marketTotal);
    if (sssEl)    sssEl.textContent    = fmt(sssTotal);
    if (savedEl)  savedEl.textContent  = fmt(saved);
    if (pctEl) {
      pctEl.textContent = marketTotal > 0
        ? `You save ${pct}% overall!`
        : "Slide to calculate your savings";
    }

    // Update cost comparison visual bars dynamically
    const marketBar = document.getElementById("marketCostBar");
    const sssBar    = document.getElementById("sssCostBar");
    if (marketTotal > 0) {
      if (marketBar) marketBar.style.width = "100%";
      if (sssBar) {
        const sssPct = Math.max(5, Math.min(100, Math.round((sssTotal / marketTotal) * 100)));
        sssBar.style.width = `${sssPct}%`;
      }
    } else {
      if (marketBar) marketBar.style.width = "0%";
      if (sssBar) sssBar.style.width = "0%";
    }
  }

  [mriSlider, dialysisSlider, pharmacySlider, mealsSlider].forEach(s =>
    s.addEventListener("input", update)
  );
  update();
}

/* ── 4. BLOOD CHECKER ────────────────────────────────────── */
function initBloodChecker() {
  const sel    = document.getElementById("bloodGroupSelect");
  const btn    = document.getElementById("checkBloodBtn");
  const result = document.getElementById("bloodResult");

  if (!sel || !btn || !result) return;

  const STOCK = {
    "O+":  { qty: 24, ok: true,  note: "High reserve. Immediate issuance supported." },
    "O-":  { qty: 3,  ok: false, note: "Limited reserves. Replacement donor requested." },
    "A+":  { qty: 16, ok: true,  note: "Adequate reserve. Standard issuance available." },
    "A-":  { qty: 1,  ok: false, note: "Critical level. Emergency matching required." },
    "B+":  { qty: 19, ok: true,  note: "Comfortable reserves. Issuance supported." },
    "B-":  { qty: 4,  ok: false, note: "Low stock alert. Active blood drives running." },
    "AB+": { qty: 8,  ok: true,  note: "Sufficient units. Storage valid." },
    "AB-": { qty: 2,  ok: false, note: "Very low. Matching rare donor registries." }
  };

  btn.addEventListener("click", () => {
    const grp = sel.value;
    if (!grp) {
      result.innerHTML = `<div class="blood-placeholder" style="color:hsl(0,80%,50%);">⚠ Please select a blood group first.</div>`;
      return;
    }

    result.innerHTML = `<div class="blood-placeholder">🔄 Querying SSS Singanallur repositories…</div>`;

    setTimeout(() => {
      const s    = STOCK[grp];
      const clr  = s.ok ? "hsl(172,72%,38%)" : "hsl(26,92%,50%)";
      const lbl  = s.ok ? "ADEQUATE RESERVE" : "LOW STOCK";
      result.innerHTML = `
        <div style="background:var(--bg-light);padding:1.5rem;border-radius:var(--r-md);border:1px solid var(--border);text-align:center;width:100%;display:flex;flex-direction:column;align-items:center;gap:.75rem;">
          <span style="display:inline-block;padding:.3rem .75rem;border-radius:var(--r-full);font-size:.72rem;font-weight:700;text-transform:uppercase;color:#fff;background:${clr};">${lbl}</span>
          <div style="display:flex;gap:2.5rem;justify-content:center;margin-top:.3rem;">
            <div>
              <div style="font-size:.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:.25rem;">Group</div>
              <div style="font-family:'Outfit',sans-serif;font-size:1.65rem;font-weight:800;color:var(--secondary);">${grp}</div>
            </div>
            <div>
              <div style="font-size:.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:.25rem;">Stock</div>
              <div style="font-family:'Outfit',sans-serif;font-size:1.65rem;font-weight:800;color:${clr};">${s.qty} Bags</div>
            </div>
          </div>
          <p style="font-size:.85rem;color:var(--text-main);margin:0;line-height:1.45;">${s.note}</p>
          <span style="font-size:.7rem;color:var(--text-light);font-style:italic;">Updated just now &mdash; Inventory system</span>
        </div>`;
      showToast(`Blood Group ${grp} inventory verified.`, "success");
    }, 850);
  });
}

/* ── 5. INQUIRY FORM ─────────────────────────────────────── */
function initInquiryForm() {
  const form = document.getElementById("inquiryForm");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name    = document.getElementById("userName")?.value.trim();
    const phone   = document.getElementById("userPhone")?.value.trim();
    const service = document.getElementById("inquiryService")?.value;
    const msg     = document.getElementById("userMessage")?.value.trim();

    if (!name || !phone || !service || !msg) {
      showToast("Please fill all required fields.", "error"); return;
    }
    if (!/^\d{10}$/.test(phone)) {
      showToast("Enter a valid 10-digit mobile number.", "error"); return;
    }

    const btn = form.querySelector("button[type='submit']");
    const orig = btn.textContent;
    btn.textContent = "Submitting…"; btn.disabled = true;

    setTimeout(() => {
      btn.textContent = orig; btn.disabled = false;
      showToast(`Thank you, ${name}! Your inquiry has been logged. SSS will contact you within 2 hours.`, "success");
      form.reset();
    }, 1200);
  });
}

/* ── 6. CAREER FORM ──────────────────────────────────────── */
function initCareerForm() {
  const form = document.getElementById("careerForm");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const first    = document.getElementById("firstName")?.value.trim();
    const email    = document.getElementById("email")?.value.trim();
    const phone    = document.getElementById("phone")?.value.trim();
    const position = document.getElementById("position")?.value;

    if (!first || !email || !phone || !position) {
      showToast("Please fill all mandatory fields.", "error"); return;
    }
    if (!/^\d{10}$/.test(phone)) {
      showToast("Enter a valid 10-digit mobile number.", "error"); return;
    }

    const btn = form.querySelector("button[type='submit']");
    const orig = btn.textContent;
    btn.textContent = "Uploading…"; btn.disabled = true;

    setTimeout(() => {
      btn.textContent = orig; btn.disabled = false;
      showToast(`Application for '${position}' submitted, ${first}! HR will contact you soon.`, "success");
      form.reset();
    }, 1500);
  });
}

/* ── 7. CONTACT FEEDBACK FORM ────────────────────────────── */
function initContactForm() {
  const form = document.getElementById("contactFeedbackForm");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name  = document.getElementById("contactName")?.value.trim();
    const phone = document.getElementById("contactPhone")?.value.trim();
    const div   = document.getElementById("contactDivision")?.value;
    const msg   = document.getElementById("contactMsg")?.value.trim();

    if (!name || !phone || !div || !msg) {
      showToast("Please fill all mandatory fields.", "error"); return;
    }
    if (!/^\d{10}$/.test(phone)) {
      showToast("Enter a valid 10-digit mobile number.", "error"); return;
    }

    const btn = form.querySelector("button[type='submit']");
    const orig = btn.textContent;
    btn.textContent = "Submitting…"; btn.disabled = true;

    setTimeout(() => {
      btn.textContent = orig; btn.disabled = false;
      showToast(`Thank you, ${name}! Feedback on '${div}' has been sent to SSS Management.`, "success");
      form.reset();
    }, 1200);
  });
}

/* ── 8. TOAST NOTIFICATIONS ──────────────────────────────── */
function showToast(message, type = "success") {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${type === "success" ? "✓" : "!"}</div>
    <span class="toast-message">${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = "opacity .3s, transform .3s";
    toast.style.opacity    = "0";
    toast.style.transform  = "translateY(12px)";
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/* ── 9. SCROLL ANIMATIONS ────────────────────────────────── */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".fade-in, .slide-up");
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -60px 0px", threshold: 0.08 });

  elements.forEach(el => observer.observe(el));
}


/* ── 10. COUNT-UP STAT ANIMATION ─────────────────────────── */
function initCountUpStats() {
  const statNums = document.querySelectorAll(".stat-num[data-target]");
  if (!statNums.length) return;

  /**
   * Animate a single stat element from 0 → target over `duration` ms
   * Easing: ease-out cubic
   */
  function animateCount(el, target, suffix, duration) {
    if (target === 0) {
      // If target is 0 (e.g. 0% Donations), just show 0 with suffix immediately
      el.textContent = "0" + suffix;
      return;
    }

    const startTime = performance.now();

    function step(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic: decelerate towards end
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.floor(eased * target);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Ensure final value is exact
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  // Use IntersectionObserver — fire once when stats panel enters viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Stagger each card slightly for a cascading effect
      statNums.forEach((el, i) => {
        const target   = parseInt(el.getAttribute("data-target"), 10);
        const suffix   = el.getAttribute("data-suffix") || "";
        const delay    = i * 120; // 120ms stagger between cards
        const duration = 1800;    // 1.8 seconds total

        setTimeout(() => animateCount(el, target, suffix, duration), delay);
      });

      // Only run once
      observer.disconnect();
    });
  }, { threshold: 0.25 });

  // Observe the stats panel container
  const statsPanel = document.querySelector(".stats-glass-panel");
  if (statsPanel) observer.observe(statsPanel);
}
