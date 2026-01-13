(() => {
  const COURSES = [
    {
      title: "Data Analysis",
      sessions: ["Starts Monday next week"],
      price: 300000,
      imageUrl: "https://i.pinimg.com/736x/de/ce/65/dece651b5a873da2ef98e854620a70ec.jpg",
    },
    {
      title: "Website Design (Frontend)",
      sessions: ["Starts Monday next week"],
      price: 300000,
      imageUrl: "https://i.pinimg.com/1200x/76/11/37/761137fc992932c7c1d069066b7b15d8.jpg",
    },
    {
      title: "Full Stack Development",
      sessions: ["Starts Monday next week"],
      price: 350000,
      imageUrl: "https://i.pinimg.com/1200x/a7/58/49/a758499316370666df04791f12cb4f3f.jpg",
    },
    {
      title: "Python Programming",
      sessions: ["Starts Monday next week"],
      price: 200000,
      imageUrl: "https://i.pinimg.com/1200x/2d/d8/03/2dd8031b5e88f0104d083e4ed6233bc0.jpg",
    },
    {
      title: "Networking",
      sessions: ["Starts Monday next week"],
      price: 350000,
      imageUrl: "https://i.pinimg.com/1200x/75/6a/a3/756aa3c54d6e62e9ea445745763992b2.jpg",
    },
    {
      title: "Cyber Security",
      sessions: ["Starts Monday next week"],
      price: 350000,
      imageUrl: "https://i.pinimg.com/1200x/5d/9a/3c/5d9a3c5fb07d88142430a8729615ba18.jpg",
    },
    {
      title: "Generative AI",
      sessions: ["Starts Monday next week"],
      price: 250000,
      imageUrl: "https://i.pinimg.com/736x/70/c0/e7/70c0e79bb2e7b2a5abed473046564124.jpg",
    },
    {
      title: "Digital Marketing and SEO",
      sessions: ["Starts Monday next week"],
      price: 250000,
      imageUrl: "https://i.pinimg.com/736x/eb/75/b1/eb75b12bf1160d6d6c27fdd9d6231e5b.jpg",
    },
    {
      title: "Videography",
      sessions: ["Starts Monday next week"],
      price: 300000,
      imageUrl: "https://i.pinimg.com/1200x/b1/d3/cd/b1d3cd4eb1576b7027b025b50e7c9f19.jpg",
    },
    {
      title: "3D Cinematic Animation",
      sessions: ["Starts Monday next week"],
      price: 250000,
      imageUrl: "https://i.pinimg.com/736x/07/1d/97/071d9733309f86d5afcfbc6ff51781f3.jpg",
    },
    {
      title: "Culinary Arts",
      sessions: ["Starts Monday next week"],
      price: 200000,
      imageUrl: "https://i.pinimg.com/736x/6b/5b/1e/6b5b1ecb411dbf669c6d651ed4e71b1c.jpg",
    },
    {
      title: "Women Empowerment",
      sessions: ["Starts Monday next week"],
      price: 150000,
      imageUrl: "https://i.pinimg.com/736x/e7/ca/d4/e7cad43a1994f14467c848c83e57d662.jpg",
    },
    {
      title: "Guidance and Counseling",
      sessions: ["Starts Monday next week"],
      price: 150000,
      imageUrl: "https://i.pinimg.com/1200x/fd/08/34/fd0834637a0ea563098f14c4d69309e8.jpg",
    },
    {
      title: "Graphic Design",
      sessions: ["Starts Monday next week"],
      price: 250000,
      imageUrl: "https://i.pinimg.com/1200x/bd/dd/2a/bddd2a086b0f4fedaf5fb5353aa70dd8.jpg",
    },
  ];

  const DEFAULT_COST = "₦350,000";

  const FALLBACK_IMAGE = (seed) =>
    `https://picsum.photos/seed/${encodeURIComponent(seed)}/900/700`;

  const formatNaira = (amount) => {
    const n = Number(amount);
    if (!Number.isFinite(n)) return DEFAULT_COST;

    try {
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
      }).format(n);
    } catch {
      return `₦${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
    }
  };

  const THEME_KEY = "koinderTheme";
  const PAYMENT_KEY = "koinderPayments";
  const CONTACT_QUEUE_KEY = "koinderContactQueue";
  const REGISTRATION_QUEUE_KEY = "koinderRegistrationQueue";

  const getTheme = () => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;

    try {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);

    const btn = byId("themeToggle");
    if (btn) btn.textContent = theme === "light" ? "Dark mode" : "Light mode";
  };

  const wireThemeToggle = () => {
    setTheme(getTheme());

    const btn = byId("themeToggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(current === "light" ? "dark" : "light");
    });
  };

  const byId = (id) => document.getElementById(id);

  const pushQueueItem = (key, item) => {
    const raw = localStorage.getItem(key);
    const arr = safeJsonParse(raw || "[]", []);
    if (!Array.isArray(arr)) {
      localStorage.setItem(key, JSON.stringify([item]));
      return;
    }
    arr.push(item);
    localStorage.setItem(key, JSON.stringify(arr));
  };

  const safeJsonParse = (s, fallback) => {
    try {
      return JSON.parse(s);
    } catch {
      return fallback;
    }
  };

  const getPayments = () => {
    const raw = localStorage.getItem(PAYMENT_KEY);
    return safeJsonParse(raw || "{}", {});
  };

  const savePayment = ({ code, course, email, phone, reference }) => {
    const payments = getPayments();
    payments[code] = {
      course,
      email,
      phone,
      reference,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(PAYMENT_KEY, JSON.stringify(payments));
  };

  const isValidPaymentCode = (code, course) => {
    if (!code) return false;
    const payments = getPayments();
    const p = payments[code];
    if (!p) return false;
    if (!course) return true;
    return String(p.course || "").trim() === String(course).trim();
  };

  const generatePaymentCode = () => {
    const part = () => Math.random().toString(36).slice(2, 6).toUpperCase();
    return `KG-${part()}-${part()}`;
  };

  const getNextWeekMonday = () => {
    const now = new Date();
    const d = new Date(now);
    const day = d.getDay(); // 0 Sun - 6 Sat
    const daysUntilNextMonday = ((8 - day) % 7) || 7;
    d.setDate(d.getDate() + daysUntilNextMonday);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const formatDateLong = (date) => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(date);
    } catch {
      return date.toDateString();
    }
  };

  const qs = new URLSearchParams(window.location.search);

  const renderCourses = () => {
    const container = byId("coursesContainer");
    if (!container) return;

    container.innerHTML = "";

    COURSES.forEach((course, idx) => {
      const col = document.createElement("div");
      col.className = "col-12 col-md-6 col-lg-4";

      const card = document.createElement("div");
      card.className = "glass rounded-4 p-3 p-md-4 course-item";

      if (course.imageUrl) {
        const img = document.createElement("img");
        img.className = "course-thumb mb-3";
        img.alt = course.title;
        img.decoding = "async";
        img.loading = "lazy";
        img.referrerPolicy = "no-referrer";
        img.addEventListener(
          "error",
          () => {
            img.src = FALLBACK_IMAGE(course.title);
          },
          { once: true }
        );
        img.src = course.imageUrl;
        card.appendChild(img);
      }

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "course-toggle btn btn-link p-0 text-white text-decoration-none fw-semibold fs-5";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", `course-panel-${idx}`);
      toggle.textContent = course.title;

      const panel = document.createElement("div");
      panel.className = "course-panel mt-3";
      panel.id = `course-panel-${idx}`;

      const sessionsLabel = document.createElement("div");
      sessionsLabel.className = "text-white-50";
      sessionsLabel.textContent = "Training sessions (dates/days):";

      const sessionsValue = document.createElement("div");
      sessionsValue.className = "fw-semibold";
      sessionsValue.textContent = course.sessions.join(" • ");

      const costLabel = document.createElement("div");
      costLabel.className = "text-white-50 mt-3";
      costLabel.textContent = "Cost:";

      const costValue = document.createElement("div");
      costValue.className = "fw-semibold";
      costValue.textContent = formatNaira(course.price);

      const ctaRow = document.createElement("div");
      ctaRow.className = "mt-3 d-flex justify-content-end";

      const cta = document.createElement("button");
      cta.type = "button";
      cta.className = "btn btn-koinder px-4 py-2 rounded-3";
      cta.textContent = "Register now";
      cta.addEventListener("click", () => {
        const url = new URL("payment.html", window.location.href);
        url.searchParams.set("course", course.title);
        window.location.href = url.toString();
      });

      ctaRow.appendChild(cta);
      panel.appendChild(sessionsLabel);
      panel.appendChild(sessionsValue);
      panel.appendChild(costLabel);
      panel.appendChild(costValue);
      panel.appendChild(ctaRow);

      toggle.addEventListener("click", () => {
        const isOpen = panel.classList.contains("open");
        document
          .querySelectorAll(".course-panel.open")
          .forEach((el) => {
            if (el !== panel) {
              el.classList.remove("open");
              const btn = el.parentElement?.querySelector("button.course-toggle");
              if (btn) btn.setAttribute("aria-expanded", "false");
            }
          });

        panel.classList.toggle("open", !isOpen);
        toggle.setAttribute("aria-expanded", String(!isOpen));
      });

      card.appendChild(toggle);
      card.appendChild(panel);
      col.appendChild(card);
      container.appendChild(col);
    });
  };

  const wireRegisterButtons = () => {
    const nav = byId("headerRegisterBtn");
    const hero = byId("heroRegisterBtn");

    [nav, hero].filter(Boolean).forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = "payment.html";
      });
    });
  };

  const wirePaymentPage = () => {
    const form = byId("paymentForm");
    if (!form) return;

    const courseTitle = byId("paymentCourseTitle");
    const amount = byId("paymentAmount");
    const status = byId("paymentStatus");
    const codeDisplay = byId("paymentCodeDisplay");
    const continueBtn = byId("continueToRegisterBtn");
    const gatewayBtn = byId("gatewayPayBtn");
    const markPaidBtn = byId("markPaidBtn");
    const gatewaySection = byId("gatewaySection");
    const bankTransferSection = byId("bankTransferSection");
    const otherPaymentSection = byId("otherPaymentSection");

    const course = qs.get("course") || "";
    if (courseTitle) courseTitle.textContent = course || "Select a course";

    const courseObj = COURSES.find((c) => c.title === course);
    if (amount) amount.textContent = courseObj ? formatNaira(courseObj.price) : DEFAULT_COST;

    const setStatus = (msg) => {
      if (status) status.textContent = msg;
    };

    if (gatewayBtn) {
      gatewayBtn.addEventListener("click", () => {
        setStatus("Starting gateway payment (backend required). If backend is not connected yet, enter a reference or your card details, then confirm to generate a demo code.");
      });
    }

    if (markPaidBtn) {
      markPaidBtn.addEventListener("click", () => {
        const method = String(form.querySelector('input[name="paymentMethod"]:checked')?.value || "gateway");
        const ref =
          method === "gateway"
            ? form.querySelector('input[name="gatewayReference"]')
            : method === "bank_transfer"
              ? form.querySelector('input[name="reference"]')
              : form.querySelector('input[name="otherDetails"]');

        if (ref) ref.focus();
        setStatus("Enter your payment reference/details, then click 'Confirm payment & get code'.");
      });
    }

    const setMethodUI = () => {
      const method = String(form.querySelector('input[name="paymentMethod"]:checked')?.value || "gateway");

      if (gatewaySection) gatewaySection.style.display = method === "gateway" ? "block" : "none";
      if (bankTransferSection) bankTransferSection.style.display = method === "bank_transfer" ? "block" : "none";
      if (otherPaymentSection) otherPaymentSection.style.display = method === "other" ? "block" : "none";
    };

    form.querySelectorAll('input[name="paymentMethod"]').forEach((el) => {
      el.addEventListener("change", setMethodUI);
    });
    setMethodUI();

    const normalizeCardNumber = (s) => String(s || "").replace(/\D/g, "").slice(0, 19);
    const normalizeCvv = (s) => String(s || "").replace(/\D/g, "").slice(0, 4);
    const normalizeExpiry = (s) => {
      const digits = String(s || "").replace(/\D/g, "").slice(0, 4);
      if (digits.length <= 2) return digits;
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    };

    const cardNumberEl = form.querySelector('input[name="cardNumber"]');
    const cardExpiryEl = form.querySelector('input[name="cardExpiry"]');
    const cardCvvEl = form.querySelector('input[name="cardCvv"]');

    if (cardNumberEl) {
      cardNumberEl.addEventListener("input", () => {
        const digits = normalizeCardNumber(cardNumberEl.value);
        cardNumberEl.value = digits.replace(/(.{4})/g, "$1 ").trim();
      });
    }
    if (cardExpiryEl) {
      cardExpiryEl.addEventListener("input", () => {
        cardExpiryEl.value = normalizeExpiry(cardExpiryEl.value);
      });
    }
    if (cardCvvEl) {
      cardCvvEl.addEventListener("input", () => {
        cardCvvEl.value = normalizeCvv(cardCvvEl.value);
      });
    }

    const confirmPaymentBackendFirst = async ({ method, course, email, phone, reference, gateway }) => {
      try {
        const res = await fetch("/api/payments/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ method, course, email, phone, reference, gateway }),
        });

        if (!res.ok) return { ok: false };
        const data = await res.json();
        if (!data || typeof data.code !== "string") return { ok: false };
        return { ok: true, code: data.code };
      } catch {
        return { ok: false };
      }
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      setStatus("");

      const fd = new FormData(form);
      const email = String(fd.get("email") || "").trim();
      const phone = String(fd.get("phone") || "").trim();
      const method = String(fd.get("paymentMethod") || "gateway");
      const gateway = String(fd.get("gateway") || "paystack");

      const cardHolderName = String(fd.get("cardHolderName") || "").trim();
      const cardNumber = normalizeCardNumber(fd.get("cardNumber"));
      const cardExpiry = String(fd.get("cardExpiry") || "").trim();
      const cardCvv = normalizeCvv(fd.get("cardCvv"));

      const reference =
        method === "gateway"
          ? String(fd.get("gatewayReference") || "").trim()
          : method === "bank_transfer"
            ? String(fd.get("reference") || "").trim()
            : String(fd.get("otherDetails") || "").trim();

      const hasCardDetails = !!(cardHolderName && cardNumber.length >= 12 && cardExpiry && cardCvv.length >= 3);

      if (!course) {
        setStatus("Please go back and select a course.");
        return;
      }
      if (!email || !phone) {
        setStatus("Please enter your email and phone.");
        return;
      }

      if (method === "gateway") {
        if (!reference && !hasCardDetails) {
          setStatus("Please enter your payment reference, or fill your card details (ATM/Virtual Card). ");
          return;
        }
      } else {
        if (!reference) {
          setStatus("Please enter your payment reference/details for confirmation.");
          return;
        }
      }

      const run = async () => {
        setStatus("Confirming payment…");

        const backend = await confirmPaymentBackendFirst({ method, course, email, phone, reference, gateway });
        const code = backend.ok ? backend.code : generatePaymentCode();

        savePayment({ code, course, email, phone, reference });

        if (codeDisplay) codeDisplay.textContent = code;
        if (continueBtn) continueBtn.disabled = false;
        setStatus(backend.ok ? "Payment confirmed. Code issued." : "Backend not connected yet. Demo code generated.");

        if (continueBtn) {
          continueBtn.addEventListener(
            "click",
            () => {
              const url = new URL("register.html", window.location.href);
              url.searchParams.set("course", course);
              url.searchParams.set("paymentCode", code);
              window.location.href = url.toString();
            },
            { once: true }
          );
        }
      };

      run();
    });
  };

  const wireContactForm = () => {
    const form = byId("contactForm");
    const status = byId("contactFormStatus");
    if (!form) return;

    const openMailToAdmin = ({ name, email, message }) => {
      const to = "admin@koinder.com.ng";
      const subject = `Koinder Global Inquiry - ${name || "Website visitor"}`;
      const body =
        `Full name: ${name || ""}\n` +
        `Email: ${email || ""}\n\n` +
        `Message:\n${message || ""}\n`;

      const url = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = url;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (status) status.textContent = "";

      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const message = String(fd.get("message") || "").trim();

      if (!name || !email || !message) {
        if (status) status.textContent = "Please fill in all fields.";
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (status) status.textContent = "Sending…";

      const payload = {
        name,
        email,
        message,
        createdAt: new Date().toISOString(),
        page: "contact",
      };

      const run = async () => {
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

          if (!res.ok) throw new Error("Request failed");

          form.reset();
          if (status) status.textContent = "Message sent successfully.";
        } catch {
          pushQueueItem(CONTACT_QUEUE_KEY, payload);
          if (status) status.textContent = "Opening email to send your message to admin@koinder.com.ng…";
          openMailToAdmin({ name, email, message });
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      };

      run();
    });
  };

  const wireRegistrationForm = () => {
    const form = byId("registrationForm");
    const status = byId("registrationStatus");
    const select = byId("desiredCourse");

    const previewTitle = byId("coursePreviewTitle");
    const previewImage = byId("coursePreviewImage");
    const registrationStartDate = byId("registrationStartDate");
    const registrationCost = byId("registrationCostAmount");

    if (previewImage) {
      previewImage.addEventListener(
        "error",
        () => {
          const seed = String(select?.value || "koinder-training") || "koinder-training";
          previewImage.src = FALLBACK_IMAGE(seed);
        },
        { once: false }
      );
    }

    if (select) {
      COURSES.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.title;
        opt.textContent = c.title;
        select.appendChild(opt);
      });

      const pre = qs.get("course");
      if (pre) select.value = pre;

      const paymentCode = qs.get("paymentCode") || "";
      const codeField = byId("paymentCode");
      if (codeField && paymentCode) codeField.value = paymentCode;

      const submitBtn = form?.querySelector('button[type="submit"]');
      const goPay = byId("goToPaymentBtn");

      const refreshGate = () => {
        const currentCourse = String(select.value || "").trim();
        const currentCode = String(byId("paymentCode")?.value || "").trim();
        const ok = isValidPaymentCode(currentCode, currentCourse);

        if (submitBtn) submitBtn.disabled = !ok;
        if (status) {
          status.textContent = ok
            ? "Payment verified. You can complete registration."
            : "Payment required. Please complete payment to receive a Payment Code.";
        }

        if (goPay) {
          goPay.onclick = () => {
            const url = new URL("payment.html", window.location.href);
            if (currentCourse) url.searchParams.set("course", currentCourse);
            window.location.href = url.toString();
          };
        }
      };

      refreshGate();
      if (codeField) codeField.addEventListener("input", refreshGate);
      select.addEventListener("change", refreshGate);

      const updatePreview = () => {
        const selected = String(select.value || "").trim();
        const course = COURSES.find((c) => c.title === selected);

        if (previewTitle) previewTitle.textContent = selected || "Select a course";
        if (previewImage) {
          previewImage.src = course?.imageUrl || FALLBACK_IMAGE("koinder-training");
          previewImage.alt = selected || "Course preview";
        }

        if (registrationCost) {
          registrationCost.textContent = course ? formatNaira(course.price) : DEFAULT_COST;
        }

        if (registrationStartDate) {
          registrationStartDate.textContent = formatDateLong(getNextWeekMonday());
        }
      };

      updatePreview();
      select.addEventListener("change", updatePreview);
    }

    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (status) status.textContent = "";

      const fd = new FormData(form);
      const fullName = String(fd.get("fullName") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const phone = String(fd.get("phone") || "").trim();
      const course = String(fd.get("course") || "").trim();
      const notes = String(fd.get("notes") || "").trim();
      const proficiency = String(fd.get("proficiency") || "").trim();
      const paymentCode = String(fd.get("paymentCode") || "").trim();

      if (!fullName || !email || !phone || !course || !proficiency || !paymentCode) {
        if (status) status.textContent = "Please fill in all required fields.";
        return;
      }

      if (!isValidPaymentCode(paymentCode, course)) {
        if (status) status.textContent = "Invalid Payment Code for the selected course. Please pay first or enter the correct code.";
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (status) status.textContent = "Submitting…";

      const payload = {
        fullName,
        email,
        phone,
        course,
        proficiency,
        paymentCode,
        cost: formatNaira(COURSES.find((c) => c.title === course)?.price),
        notes,
        createdAt: new Date().toISOString(),
        page: "register",
      };

      const run = async () => {
        try {
          const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

          if (!res.ok) throw new Error("Request failed");

          form.reset();
          if (status) status.textContent = "Registration submitted successfully.";
        } catch {
          pushQueueItem(REGISTRATION_QUEUE_KEY, payload);
          if (status) status.textContent = "Backend not connected yet. Your registration was saved and will be submitted once the server is added.";
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      };

      run();
    });
  };

  const setDynamicBits = () => {
    const y = byId("year");
    if (y) y.textContent = String(new Date().getFullYear());

    const start = byId("trainingStartDate");
    if (start) start.textContent = formatDateLong(getNextWeekMonday());
  };

  const upgradeBackgroundIfPossible = () => {
    const preferred = "https://source.unsplash.com/QckxruozjRg/1920x1080";
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.onload = () => {
      document.documentElement.style.setProperty(
        "--koinder-bg-image",
        `url(\"${preferred}\")`
      );
    };
    img.onerror = () => {
      // Keep the default --koinder-bg-image (picsum) if Unsplash fails.
    };
    img.src = preferred;
  };

  const wireRevealAnimations = () => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return;

    try {
      const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        els.forEach((el) => el.classList.add("is-visible"));
        return;
      }
    } catch {
      // ignore
    }

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    els.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 60, 240)}ms`;
      io.observe(el);
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    wireThemeToggle();
    setDynamicBits();
    upgradeBackgroundIfPossible();
    wireRevealAnimations();
    renderCourses();
    wireRegisterButtons();
    wirePaymentPage();
    wireContactForm();
    wireRegistrationForm();
  });
})();
