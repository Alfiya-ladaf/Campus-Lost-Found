/* ==========================================================================
   Campus Lost & Found — Shared application core
   Loaded on every page. Handles theme boot, demo data, localStorage,
   shared cards, notifications, modals and home-page rendering.
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE = {
    items: "clf_items_v1",
    theme: "clf_theme",
    contact: "clf_contact",
    flash: "clf_flash"
  };

  var CATEGORIES = [
    { id: "electronics", label: "Electronics", icon: "laptop" },
    { id: "documents", label: "Documents", icon: "file-text" },
    { id: "accessories", label: "Accessories", icon: "watch" },
    { id: "books", label: "Books", icon: "book-open" },
    { id: "clothing", label: "Clothing", icon: "shirt" },
    { id: "others", label: "Others", icon: "package" }
  ];

  var CAMPUS_LOCATIONS = [
    "Central Library",
    "Student Union Cafeteria",
    "Hostel Block A",
    "Hostel Block B",
    "Science Block",
    "Arts Block",
    "Lecture Hall 1",
    "Lecture Hall 3",
    "Sports Complex",
    "Basketball Court",
    "Main Auditorium",
    "Bus Stop, Gate 2",
    "Parking Lot",
    "Student Services Office"
  ];

  /* Apply the saved theme before the document paints to avoid a flash. */
  try {
    var savedTheme = localStorage.getItem(STORAGE.theme);
    document.documentElement.setAttribute(
      "data-theme",
      savedTheme === "dark" ? "dark" : "light"
    );
  } catch (error) {
    document.documentElement.setAttribute("data-theme", "light");
  }

  /* ----------------------------------------------------------------------
     Demo contacts & items
     ---------------------------------------------------------------------- */
  var DEMO_CONTACTS = {
    aarav: {
      name: "Aarav Sharma",
      email: "aarav.sharma@campus.edu",
      phone: "+1 (555) 014-2201"
    },
    priya: {
      name: "Priya Nair",
      email: "priya.nair@campus.edu",
      phone: "+1 (555) 014-2202"
    },
    rohan: {
      name: "Rohan Mehta",
      email: "rohan.mehta@campus.edu",
      phone: "+1 (555) 014-2203"
    },
    ananya: {
      name: "Ananya Iyer",
      email: "ananya.iyer@campus.edu",
      phone: "+1 (555) 014-2204"
    },
    kabir: {
      name: "Kabir Singh",
      email: "kabir.singh@campus.edu",
      phone: "+1 (555) 014-2205"
    },
    meera: {
      name: "Meera Krishnan",
      email: "meera.krishnan@campus.edu",
      phone: "+1 (555) 014-2206"
    },
    dev: {
      name: "Dev Patel",
      email: "dev.patel@campus.edu",
      phone: "+1 (555) 014-2207"
    },
    sara: {
      name: "Sara Ali",
      email: "sara.ali@campus.edu",
      phone: "+1 (555) 014-2208"
    },
    ishan: {
      name: "Ishan Verma",
      email: "ishan.verma@campus.edu",
      phone: "+1 (555) 014-2209"
    },
    nisha: {
      name: "Nisha Rao",
      email: "nisha.rao@campus.edu",
      phone: "+1 (555) 014-2210"
    },
    aditya: {
      name: "Aditya Menon",
      email: "aditya.menon@campus.edu",
      phone: "+1 (555) 014-2211"
    },
    tara: {
      name: "Tara Joshi",
      email: "tara.joshi@campus.edu",
      phone: "+1 (555) 014-2212"
    }
  };

  var DEMO_SEEDS = [
    {
      id: "clf-demo-1",
      type: "lost",
      name: "AirPods Pro (2nd gen)",
      category: "electronics",
      description:
        "White AirPods Pro in a charging case with a small scratch near the hinge. The left earbud has a tiny blue smudge on the stem. I last used them at the study tables near the east windows.",
      location: "Central Library, 2nd floor",
      image: "airpods",
      contact: "aarav",
      daysAgo: 1,
      dateOffset: 2,
      hour: 16,
      minute: 20,
      status: "active"
    },
    {
      id: "clf-demo-2",
      type: "found",
      name: "Brown leather wallet",
      category: "accessories",
      description:
        "Brown bifold wallet with a blue student card visible inside. It was handed to the cafeteria help desk and is now with me for safekeeping. Please describe the card inside so I can return it to the right person.",
      location: "Student Union Cafeteria",
      image: "wallet",
      contact: "priya",
      daysAgo: 2,
      dateOffset: 2,
      hour: 11,
      minute: 10,
      status: "active"
    },
    {
      id: "clf-demo-3",
      type: "lost",
      name: "Dorm keys with blue keychain",
      category: "accessories",
      description:
        "Three dorm keys on a blue carabiner with a small white name tag. One key has a silver ring around the head. Lost somewhere between Hostel Block B and the night canteen.",
      location: "Hostel Block B entrance",
      image: "keys",
      contact: "rohan",
      daysAgo: 3,
      dateOffset: 3,
      hour: 8,
      minute: 40,
      status: "active"
    },
    {
      id: "clf-demo-4",
      type: "found",
      name: "Casio FX-991 calculator",
      category: "electronics",
      description:
        "Casio FX-991EX scientific calculator with a name written on the back in black marker. Left behind on the last bench in Room 204 after the afternoon physics lab.",
      location: "Science Block, Room 204",
      image: "calculator",
      contact: "ananya",
      daysAgo: 4,
      dateOffset: 4,
      hour: 14,
      minute: 5,
      status: "active"
    },
    {
      id: "clf-demo-5",
      type: "lost",
      name: "Student ID card (A. Sharma)",
      category: "documents",
      description:
        "Student ID card with the initials A.S. and a blue lanyard attached. The photo shows a student in a black jacket. Lost near the sports complex parking area on the way to practice.",
      location: "Sports Complex parking",
      image: "student-id",
      contact: "kabir",
      daysAgo: 5,
      dateOffset: 5,
      hour: 10,
      minute: 15,
      status: "active"
    },
    {
      id: "clf-demo-6",
      type: "found",
      name: "Grey oversized hoodie",
      category: "clothing",
      description:
        "Grey oversized hoodie, size M, with a small white paint mark on the left sleeve. Found draped over a chair in Lecture Hall 3 after the morning lecture.",
      location: "Lecture Hall 3",
      image: "hoodie",
      contact: "meera",
      daysAgo: 6,
      dateOffset: 6,
      hour: 17,
      minute: 30,
      status: "active"
    },
    {
      id: "clf-demo-7",
      type: "lost",
      name: "\u201CIntroduction to Algorithms\u201D textbook",
      category: "books",
      description:
        "Copy of Introduction to Algorithms (4th edition) with orange sticky notes in chapters 3 and 4. My name is written inside the front cover. Last used at a desk on the third floor of the library.",
      location: "Central Library, 3rd floor",
      image: "textbook",
      contact: "dev",
      daysAgo: 7,
      dateOffset: 8,
      hour: 9,
      minute: 20,
      status: "active"
    },
    {
      id: "clf-demo-8",
      type: "found",
      name: "Blue Hydro Flask bottle",
      category: "others",
      description:
        "Blue Hydro Flask with a dent near the base and a round sticker of a mountain on the lid. Found on the bench next to the basketball court. The sports office is holding it for safekeeping.",
      location: "Basketball Court",
      image: "bottle",
      contact: "sara",
      daysAgo: 8,
      dateOffset: 8,
      hour: 12,
      minute: 40,
      status: "active"
    },
    {
      id: "clf-demo-9",
      type: "lost",
      name: "Black laptop backpack",
      category: "accessories",
      description:
        "Black laptop backpack with a grey front panel and a red keychain attached to the zip. It contains a notebook and a charging cable. Last seen at the bus stop near Gate 2.",
      location: "Bus Stop, Gate 2",
      image: "backpack",
      contact: "ishan",
      daysAgo: 9,
      dateOffset: 9,
      hour: 18,
      minute: 10,
      status: "active"
    },
    {
      id: "clf-demo-10",
      type: "found",
      name: "iPhone 13 with clear case",
      category: "electronics",
      description:
        "iPhone 13 in a clear case with a small crack in the top corner. The screen is locked, but Siri works. Found on a table in the cafeteria seating area and handed to the front desk.",
      location: "Cafeteria seating area",
      image: "phone",
      contact: "nisha",
      daysAgo: 10,
      dateOffset: 10,
      hour: 13,
      minute: 25,
      status: "active"
    },
    {
      id: "clf-demo-11",
      type: "lost",
      name: "Round prescription glasses",
      category: "accessories",
      description:
        "Round tortoise-shell frames with blue light lenses and a small scratch on the right lens. Lost at the main auditorium after the cultural fest rehearsals. The owner has now been contacted.",
      location: "Main Auditorium",
      image: "glasses",
      contact: "aditya",
      daysAgo: 16,
      dateOffset: 17,
      hour: 19,
      minute: 5,
      status: "reunited"
    },
    {
      id: "clf-demo-12",
      type: "found",
      name: "Teal compact umbrella",
      category: "others",
      description:
        "Compact teal umbrella with a wooden handle and a broken strap. Found leaning against a pillar in the Arts Block lobby on a rainy afternoon. Reunited with its owner the next day.",
      location: "Arts Block lobby",
      image: "umbrella",
      contact: "tara",
      daysAgo: 20,
      dateOffset: 20,
      hour: 15,
      minute: 45,
      status: "reunited"
    }
  ];

  /* ----------------------------------------------------------------------
     Small utilities
     ---------------------------------------------------------------------- */
  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function localDateString(date) {
    return (
      date.getFullYear() +
      "-" +
      pad2(date.getMonth() + 1) +
      "-" +
      pad2(date.getDate())
    );
  }

  function dateDaysAgo(days) {
    var date = new Date();
    date.setDate(date.getDate() - days);
    return localDateString(date);
  }

  function stampDaysAgo(days, hour, minute) {
    var date = new Date();
    date.setDate(date.getDate() - days);
    date.setHours(hour || 10, minute || 0, 0, 0);
    return date.toISOString();
  }

  function buildDemoItems() {
    return DEMO_SEEDS.map(function (seed) {
      return {
        id: seed.id,
        type: seed.type,
        name: seed.name,
        category: seed.category,
        description: seed.description,
        location: seed.location,
        date: dateDaysAgo(seed.dateOffset),
        image: "assets/images/" + seed.image + ".svg",
        contact: Object.assign({}, DEMO_CONTACTS[seed.contact]),
        createdAt: stampDaysAgo(seed.daysAgo, seed.hour, seed.minute),
        status: seed.status
      };
    });
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function safeImageSrc(value) {
    var src = String(value == null ? "" : value).trim();
    if (!src) return "";
    if (
      /^assets\/images\/[a-z0-9._-]+\.(svg|png|jpe?g|webp|gif)$/i.test(src)
    ) {
      return src;
    }
    if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(src)) {
      return src;
    }
    return "";
  }

  function parseDateValue(value) {
    if (!value) return null;
    var match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value));
    if (match) {
      var localDate = new Date(
        Number(match[1]),
        Number(match[2]) - 1,
        Number(match[3])
      );
      return isNaN(localDate.getTime()) ? null : localDate;
    }
    var parsed = new Date(value);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  function formatDate(value, style) {
    var date = parseDateValue(value);
    if (!date) return "Date not available";
    var options =
      style === "short"
        ? { month: "short", day: "numeric" }
        : style === "long"
          ? { month: "long", day: "numeric", year: "numeric" }
          : { month: "short", day: "numeric", year: "numeric" };
    return new Intl.DateTimeFormat("en-US", options).format(date);
  }

  function timeAgo(value) {
    var date = new Date(value);
    if (isNaN(date.getTime())) return "";
    var diff = Date.now() - date.getTime();
    if (diff < 60000) return "Just now";
    var minutes = Math.floor(diff / 60000);
    if (minutes < 60) return minutes + "m ago";
    var hours = Math.floor(minutes / 60);
    if (hours < 24) return hours + "h ago";
    var days = Math.floor(hours / 24);
    if (days < 7) return days + "d ago";
    return formatDate(value);
  }

  function getCategory(categoryId) {
    return (
      CATEGORIES.find(function (category) {
        return category.id === categoryId;
      }) || CATEGORIES[CATEGORIES.length - 1]
    );
  }

  function typeLabel(type) {
    return type === "found" ? "Found" : "Lost";
  }

  function dateLabelFor(type) {
    return type === "found" ? "Date found" : "Date lost";
  }

  function initials(name) {
    var parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "CL";
    return (
      (parts[0].charAt(0) || "") + (parts.length > 1 ? parts[1].charAt(0) : "")
    ).toUpperCase();
  }

  function firstName(name) {
    return String(name || "Campus member").trim().split(/\s+/)[0];
  }

  function createId() {
    return (
      "item-" +
      Date.now().toString(36) +
      "-" +
      Math.random().toString(36).slice(2, 8)
    );
  }

  function normalizeItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    var name = String(raw.name || "").trim();
    if (!name) return null;
    var contact = raw.contact && typeof raw.contact === "object" ? raw.contact : {};
    return {
      id: String(raw.id || createId()),
      type: raw.type === "found" ? "found" : "lost",
      name: name.slice(0, 120),
      category: getCategory(String(raw.category || "others")).id,
      description: String(raw.description || "").slice(0, 1200),
      location: String(raw.location || "Campus").slice(0, 140),
      date: /^\d{4}-\d{2}-\d{2}$/.test(String(raw.date))
        ? String(raw.date)
        : localDateString(new Date()),
      image: typeof raw.image === "string" ? raw.image : "",
      contact: {
        name: String(contact.name || "Campus member").slice(0, 100),
        email: String(contact.email || "").slice(0, 160),
        phone: String(contact.phone || "").slice(0, 40)
      },
      createdAt: !isNaN(new Date(raw.createdAt).getTime())
        ? new Date(raw.createdAt).toISOString()
        : new Date().toISOString(),
      status: raw.status === "reunited" ? "reunited" : "active"
    };
  }

  /* ----------------------------------------------------------------------
     Storage
     ---------------------------------------------------------------------- */
  var fallbackItems = null;

  function readRawItems() {
    var raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE.items);
    } catch (error) {
      raw = null;
    }

    if (raw === null) {
      var demo = buildDemoItems();
      saveItems(demo);
      return demo;
    }

    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed
          .map(normalizeItem)
          .filter(function (item) {
            return Boolean(item);
          });
      }
    } catch (error) {
      /* Fall through and restore the demo set. */
    }

    var restored = buildDemoItems();
    saveItems(restored);
    return restored;
  }

  function getItems() {
    if (fallbackItems) return fallbackItems.slice();
    return readRawItems();
  }

  function saveItems(items) {
    var normalized = items
      .map(normalizeItem)
      .filter(function (item) {
        return Boolean(item);
      });
    fallbackItems = normalized.slice();
    try {
      window.localStorage.setItem(STORAGE.items, JSON.stringify(normalized));
    } catch (error) {
      if (error && (error.name === "QuotaExceededError" || error.code === 22)) {
        throw new Error(
          "Your browser storage is full. Try a smaller photo or remove an older listing."
        );
      }
      throw error;
    }
    window.dispatchEvent(
      new CustomEvent("clf:items-changed", { detail: { items: normalized } })
    );
    return normalized;
  }

  function getItemById(id) {
    return (
      getItems().find(function (item) {
        return item.id === id;
      }) || null
    );
  }

  function addItem(item) {
    var items = getItems();
    items.unshift(normalizeItem(item));
    return saveItems(items);
  }

  function updateItem(id, patch) {
    var items = getItems();
    var index = items.findIndex(function (item) {
      return item.id === id;
    });
    if (index === -1) return null;
    items[index] = normalizeItem(Object.assign({}, items[index], patch));
    saveItems(items);
    return items[index];
  }

  function deleteItem(id) {
    var items = getItems().filter(function (item) {
      return item.id !== id;
    });
    saveItems(items);
    return items;
  }

  function getStats() {
    var items = getItems();
    return {
      total: items.length,
      lost: items.filter(function (item) {
        return item.type === "lost";
      }).length,
      found: items.filter(function (item) {
        return item.type === "found";
      }).length,
      reunited: items.filter(function (item) {
        return item.status === "reunited";
      }).length,
      active: items.filter(function (item) {
        return item.status !== "reunited";
      }).length
    };
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  /* ----------------------------------------------------------------------
     Rendering helpers
     ---------------------------------------------------------------------- */
  function refreshIcons(root) {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      try {
        window.lucide.createIcons();
      } catch (error) {
        /* Icons are decorative; never let them break the page. */
      }
    }
  }

  function renderItemCard(item) {
    var category = getCategory(item.category);
    var reunited = item.status === "reunited";
    var image = safeImageSrc(item.image);
    var href = "item-details.html?id=" + encodeURIComponent(item.id);
    var media = image
      ? '<img src="' +
        escapeHtml(image) +
        '" alt="' +
        escapeHtml(item.name) +
        '" loading="lazy">'
      : '<div class="item-media-placeholder" role="img" aria-label="' +
        escapeHtml(category.label + " item") +
        '"><i data-lucide="' +
        category.icon +
        '"></i></div>';

    return (
      '<article class="item-card' +
      (reunited ? " item-card--reunited" : "") +
      '">' +
      '<a class="item-card__media" href="' +
      href +
      '" aria-label="View details for ' +
      escapeHtml(item.name) +
      '">' +
      media +
      '<span class="item-card__badges">' +
      '<span class="badge badge--' +
      item.type +
      '">' +
      typeLabel(item.type) +
      "</span>" +
      (reunited
        ? '<span class="badge badge--reunited"><i data-lucide="check"></i>Reunited</span>'
        : "") +
      "</span>" +
      "</a>" +
      '<div class="item-card__body">' +
      '<div class="item-card__topline">' +
      '<span class="chip"><i data-lucide="' +
      category.icon +
      '"></i>' +
      escapeHtml(category.label) +
      "</span>" +
      '<span class="item-card__reported">' +
      escapeHtml(timeAgo(item.createdAt)) +
      "</span>" +
      "</div>" +
      '<h3 class="item-card__title"><a href="' +
      href +
      '">' +
      escapeHtml(item.name) +
      "</a></h3>" +
      '<div class="item-card__meta">' +
      '<span><i data-lucide="map-pin"></i>' +
      escapeHtml(item.location) +
      "</span>" +
      '<span><i data-lucide="calendar"></i>' +
      escapeHtml(formatDate(item.date)) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="item-card__footer">' +
      '<span class="item-card__reported">' +
      (reunited
        ? "Reunited with owner"
        : "By " + escapeHtml(firstName(item.contact.name))) +
      "</span>" +
      '<a class="btn btn--ghost item-card__cta" href="' +
      href +
      '">View details <i data-lucide="arrow-right"></i></a>' +
      "</div>" +
      "</article>"
    );
  }

  /* ----------------------------------------------------------------------
     Theme
     ---------------------------------------------------------------------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist) {
    var nextTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE.theme, nextTheme);
      } catch (error) {
        /* Theme still applies for this page. */
      }
    }

    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.innerHTML =
        '<i data-lucide="' + (nextTheme === "dark" ? "sun" : "moon") + '"></i>';
      button.setAttribute(
        "aria-label",
        nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      button.setAttribute(
        "title",
        nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    });

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", nextTheme === "dark" ? "#071321" : "#f5f9ff");
    }

    refreshIcons();
  }

  function initTheme() {
    applyTheme(currentTheme(), false);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
      });
    });
  }

  /* ----------------------------------------------------------------------
     Header, navigation & tiny page utilities
     ---------------------------------------------------------------------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    function updateHeader() {
      header.classList.toggle("is-scrolled", window.scrollY > 6);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    var backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);

    var isOpen = false;

    function setNavIcon(open) {
      var icon = toggle.querySelector("[data-nav-icon]") || toggle.querySelector("svg");
      if (!icon) return;
      var replacement = document.createElement("i");
      replacement.setAttribute("data-lucide", open ? "x" : "menu");
      replacement.setAttribute("data-nav-icon", "");
      icon.replaceWith(replacement);
      refreshIcons();
    }

    function openNav() {
      if (isOpen) return;
      isOpen = true;
      nav.classList.add("is-open");
      backdrop.classList.add("is-visible");
      document.body.classList.add("no-scroll");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      setNavIcon(true);
    }

    function closeNav(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      nav.classList.remove("is-open");
      backdrop.classList.remove("is-visible");
      document.body.classList.remove("no-scroll");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      setNavIcon(false);
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      if (isOpen) {
        closeNav(true);
      } else {
        openNav();
      }
    });

    backdrop.addEventListener("click", function () {
      closeNav(false);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen) closeNav(true);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && isOpen) closeNav(false);
    });
  }

  function initUtilityButtons() {
    document.querySelectorAll("[data-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });

    document.querySelectorAll("[data-to-top]").forEach(function (button) {
      button.addEventListener("click", function () {
        var reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  }

  /* ----------------------------------------------------------------------
     Toasts & session flash messages
     ---------------------------------------------------------------------- */
  function ensureToastRegion() {
    var region = document.querySelector(".toast-region");
    if (region) return region;
    region = document.createElement("div");
    region.className = "toast-region";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("aria-atomic", "false");
    document.body.appendChild(region);
    return region;
  }

  function showToast(message, type, duration) {
    if (!document.body) return;
    var region = ensureToastRegion();
    var toastType = type === "error" || type === "info" ? type : "success";
    var iconName =
      toastType === "error"
        ? "alert-circle"
        : toastType === "info"
          ? "info"
          : "check-circle";
    var toast = document.createElement("div");
    toast.className = "toast toast--" + toastType;
    toast.setAttribute("role", toastType === "error" ? "alert" : "status");
    toast.innerHTML =
      '<span class="toast__icon"><i data-lucide="' +
      iconName +
      '"></i></span>' +
      '<p class="toast__message">' +
      escapeHtml(message) +
      "</p>" +
      '<button class="toast__close" type="button" aria-label="Dismiss notification"><i data-lucide="x"></i></button>';

    while (region.children.length >= 4) {
      region.removeChild(region.firstElementChild);
    }

    var timeoutId;
    var dismissed = false;

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      window.clearTimeout(timeoutId);
      toast.classList.add("is-leaving");
      window.setTimeout(function () {
        toast.remove();
      }, 210);
    }

    toast.querySelector(".toast__close").addEventListener("click", dismiss);
    region.appendChild(toast);
    refreshIcons(toast);
    timeoutId = window.setTimeout(dismiss, duration || 4800);
  }

  function clearToasts() {
    document.querySelectorAll(".toast-region .toast").forEach(function (toast) {
      toast.remove();
    });
  }

  function setFlash(message, type) {
    try {
      window.sessionStorage.setItem(
        STORAGE.flash,
        JSON.stringify({ message: message, type: type || "success" })
      );
    } catch (error) {
      /* A flash is a convenience; ignore unavailable storage. */
    }
  }

  function consumeFlash() {
    var raw = null;
    try {
      raw = window.sessionStorage.getItem(STORAGE.flash);
      if (raw) window.sessionStorage.removeItem(STORAGE.flash);
    } catch (error) {
      return;
    }
    if (!raw) return;
    try {
      var flash = JSON.parse(raw);
      if (flash && flash.message) showToast(flash.message, flash.type || "success");
    } catch (error) {
      /* Ignore malformed flash entries. */
    }
  }

  /* ----------------------------------------------------------------------
     Clipboard
     ---------------------------------------------------------------------- */
  function legacyCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "-9999px";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    field.remove();
    return copied;
  }

  function copyToClipboard(text) {
    var value = String(text == null ? "" : text);
    if (!value) return Promise.resolve(false);
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard
        .writeText(value)
        .then(function () {
          return true;
        })
        .catch(function () {
          return legacyCopy(value);
        });
    }
    return Promise.resolve(legacyCopy(value));
  }

  /* ----------------------------------------------------------------------
     Dialogs
     ---------------------------------------------------------------------- */
  function createDialog(html, className) {
    var dialog = document.createElement("dialog");
    dialog.className = "modal" + (className ? " " + className : "");
    dialog.innerHTML = '<div class="modal__card">' + html + "</div>";

    var previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.body.appendChild(dialog);

    dialog.querySelectorAll("[data-close-modal]").forEach(function (button) {
      button.addEventListener("click", function () {
        dialog.close();
      });
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      dialog.remove();
      if (previousFocus && document.contains(previousFocus)) {
        try {
          previousFocus.focus();
        } catch (error) {
          /* No-op. */
        }
      }
    });

    dialog.showModal();
    refreshIcons(dialog);
    return dialog;
  }

  function openConfirmModal(options) {
    var config = options || {};
    var isDanger = config.tone !== "primary";
    var confirmLabel = config.confirmLabel || "Confirm";
    var cancelLabel = config.cancelLabel || "Cancel";
    var icon = config.icon || (isDanger ? "alert-triangle" : "help-circle");
    var html =
      '<div class="modal__head">' +
      '<div class="modal__heading">' +
      '<span class="modal__icon ' +
      (isDanger ? "modal__icon--danger" : "") +
      '"><i data-lucide="' +
      escapeHtml(icon) +
      '"></i></span>' +
      "<div><h2>" +
      escapeHtml(config.title || "Are you sure?") +
      "</h2>" +
      (config.subtitle ? "<p>" + escapeHtml(config.subtitle) + "</p>" : "") +
      "</div></div>" +
      '<button class="icon-btn modal__close" type="button" data-close-modal aria-label="Close dialog"><i data-lucide="x"></i></button>' +
      "</div>" +
      '<p class="modal__desc">' +
      escapeHtml(config.message || "") +
      "</p>" +
      '<div class="modal__actions">' +
      '<button class="btn btn--secondary" type="button" data-close-modal>' +
      escapeHtml(cancelLabel) +
      "</button>" +
      '<button class="btn ' +
      (isDanger ? "btn--danger" : "btn--primary") +
      '" type="button" data-confirm>' +
      escapeHtml(confirmLabel) +
      "</button>" +
      "</div>";

    var dialog = createDialog(html);
    var confirmButton = dialog.querySelector("[data-confirm]");

    confirmButton.addEventListener("click", function () {
      confirmButton.disabled = true;
      confirmButton.classList.add("is-loading");
      var originalLabel = confirmButton.textContent;
      confirmButton.textContent = "Working\u2026";

      Promise.resolve(config.onConfirm ? config.onConfirm() : null)
        .then(function () {
          dialog.close();
        })
        .catch(function (error) {
          confirmButton.disabled = false;
          confirmButton.classList.remove("is-loading");
          confirmButton.textContent = originalLabel;
          showToast(
            (error && error.message) || "Something went wrong. Please try again.",
            "error"
          );
        });
    });

    var cancelButton = dialog.querySelector("[data-close-modal]");
    if (cancelButton) {
      window.setTimeout(function () {
        if (cancelButton.isConnected) cancelButton.focus();
      }, 30);
    }
  }

  function openContactModal(item) {
    if (!item) return;
    var contact = item.contact || {};
    var email = String(contact.email || "").trim();
    var phone = String(contact.phone || "").trim();
    if (!email && !phone) {
      showToast("This listing does not have contact details yet.", "error");
      return;
    }

    var isFounded = item.type === "found";
    var heading = isFounded ? "Contact the finder" : "Contact the owner";
    var emailHref = "mailto:" + encodeURIComponent(email);
    var phoneHref = "tel:" + phone.replace(/[^\d+]/g, "");
    var rows = "";

    if (email) {
      rows +=
        '<div class="contact-row">' +
        '<span class="contact-row__icon"><i data-lucide="mail"></i></span>' +
        '<div class="contact-row__body"><span>Email</span><a href="' +
        escapeHtml(emailHref) +
        '">' +
        escapeHtml(email) +
        "</a></div>" +
        '<button class="contact-copy" type="button" data-copy-email aria-label="Copy email address" title="Copy email"><i data-lucide="copy"></i></button>' +
        "</div>";
    }

    if (phone) {
      rows +=
        '<div class="contact-row">' +
        '<span class="contact-row__icon"><i data-lucide="phone"></i></span>' +
        '<div class="contact-row__body"><span>Phone</span><a href="' +
        escapeHtml(phoneHref) +
        '">' +
        escapeHtml(phone) +
        "</a></div>" +
        '<button class="contact-copy" type="button" data-copy-phone aria-label="Copy phone number" title="Copy phone"><i data-lucide="copy"></i></button>' +
        "</div>";
    }

    var actions = "";
    if (phone) {
      actions +=
        '<a class="btn btn--secondary" href="' +
        escapeHtml(phoneHref) +
        '"><i data-lucide="phone"></i>Call</a>';
    }
    if (email) {
      actions +=
        '<a class="btn btn--primary" href="' +
        escapeHtml(emailHref) +
        '"><i data-lucide="mail"></i>Send email</a>';
    }

    var html =
      '<div class="modal__head">' +
      '<div class="modal__heading">' +
      '<span class="modal__icon modal__icon--success"><i data-lucide="' +
      (isFounded ? "hand-heart" : "user-round-check") +
      '"></i></span>' +
      "<div><h2>" +
      escapeHtml(heading) +
      "</h2><p>About \u201C" +
      escapeHtml(item.name) +
      "\u201D</p></div></div>" +
      '<button class="icon-btn modal__close" type="button" data-close-modal aria-label="Close dialog"><i data-lucide="x"></i></button>' +
      "</div>" +
      '<div class="contact-profile">' +
      '<span class="avatar">' +
      escapeHtml(initials(contact.name)) +
      "</span>" +
      "<div><strong>" +
      escapeHtml(contact.name || "Campus member") +
      "</strong><span>" +
      (isFounded
        ? "Found this item and is keeping it safe"
        : "Reported this lost item") +
      "</span></div></div>" +
      '<div class="contact-list">' +
      rows +
      "</div>" +
      '<div class="modal__safety"><i data-lucide="shield-alert"></i><span>Meet in a busy campus location, verify ownership before handing anything over, and never share OTPs or make payments.</span></div>' +
      '<div class="modal__actions">' +
      actions +
      "</div>";

    var dialog = createDialog(html);

    var emailCopy = dialog.querySelector("[data-copy-email]");
    if (emailCopy) {
      emailCopy.addEventListener("click", function () {
        copyToClipboard(email).then(function (ok) {
          showToast(
            ok ? "Email address copied." : "Could not copy automatically. Please select the address.",
            ok ? "success" : "error"
          );
        });
      });
    }

    var phoneCopy = dialog.querySelector("[data-copy-phone]");
    if (phoneCopy) {
      phoneCopy.addEventListener("click", function () {
        copyToClipboard(phone).then(function (ok) {
          showToast(
            ok ? "Phone number copied." : "Could not copy automatically. Please select the number.",
            ok ? "success" : "error"
          );
        });
      });
    }
  }

  function openImageModal(src, alt) {
    var safeSrc = safeImageSrc(src);
    if (!safeSrc) {
      showToast("No photo is available for this listing.", "info");
      return;
    }
    createDialog(
      '<button class="icon-btn modal__image-close" type="button" data-close-modal aria-label="Close image"><i data-lucide="x"></i></button>' +
        '<img src="' +
        escapeHtml(safeSrc) +
        '" alt="' +
        escapeHtml(alt || "Item photo") +
        '">',
      "modal--image"
    );
  }

  /* ----------------------------------------------------------------------
     Home page
     ---------------------------------------------------------------------- */
  function initHome() {
    var statElements = document.querySelectorAll("[data-stat]");
    if (statElements.length) {
      var stats = getStats();
      statElements.forEach(function (element) {
        var key = element.getAttribute("data-stat");
        if (typeof stats[key] === "number") {
          element.textContent = String(stats[key]);
        }
      });
    }

    var recentContainer = document.querySelector("[data-recent-items]");
    if (!recentContainer) return;

    var items = getItems()
      .slice()
      .sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      })
      .slice(0, 3);

    if (!items.length) {
      recentContainer.classList.remove("item-grid", "item-grid--recent");
      recentContainer.innerHTML =
        '<div class="empty-state">' +
        '<span class="empty-state__icon"><i data-lucide="package-search"></i></span>' +
        "<h2>No items on the board yet</h2>" +
        "<p>Be the first to help someone on campus. A reported item only takes a minute.</p>" +
        '<div class="empty-state__actions">' +
        '<a class="btn btn--primary" href="report-lost.html"><i data-lucide="plus"></i>Report a lost item</a>' +
        '<a class="btn btn--secondary" href="report-found.html"><i data-lucide="package-plus"></i>Report a found item</a>' +
        "</div></div>";
    } else {
      recentContainer.classList.add("item-grid", "item-grid--recent");
      recentContainer.innerHTML = items.map(renderItemCard).join("");
    }

    refreshIcons(recentContainer);
  }

  /* ----------------------------------------------------------------------
     Boot
     ---------------------------------------------------------------------- */
  function init() {
    initTheme();
    initHeader();
    initMobileNav();
    initUtilityButtons();
    initHome();
    refreshIcons();
    consumeFlash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* Public API used by the page-specific scripts. */
  window.CampusLF = {
    STORAGE: STORAGE,
    CATEGORIES: CATEGORIES,
    CAMPUS_LOCATIONS: CAMPUS_LOCATIONS,
    getItems: getItems,
    saveItems: saveItems,
    getItemById: getItemById,
    addItem: addItem,
    updateItem: updateItem,
    deleteItem: deleteItem,
    getStats: getStats,
    getCategory: getCategory,
    getQueryParam: getQueryParam,
    renderItemCard: renderItemCard,
    refreshIcons: refreshIcons,
    escapeHtml: escapeHtml,
    safeImageSrc: safeImageSrc,
    formatDate: formatDate,
    timeAgo: timeAgo,
    initials: initials,
    firstName: firstName,
    typeLabel: typeLabel,
    dateLabelFor: dateLabelFor,
    createId: createId,
    showToast: showToast,
    clearToasts: clearToasts,
    setFlash: setFlash,
    copyToClipboard: copyToClipboard,
    openConfirmModal: openConfirmModal,
    openContactModal: openContactModal,
    openImageModal: openImageModal
  };
})();
