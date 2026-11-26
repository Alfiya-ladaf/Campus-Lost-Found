/* ==========================================================================
   Campus Lost & Found — Item details
   Renders a listing from localStorage and wires safe contact, sharing,
   status tracking and deletion.
   ========================================================================== */
(function () {
  "use strict";

  var API = window.CampusLF;
  if (!API) return;

  var root;
  var item = null;

  function breadcrumbs(current) {
    return (
      '<nav class="breadcrumbs" aria-label="Breadcrumb">' +
      '<a href="index.html"><i data-lucide="home"></i>Home</a>' +
      '<i data-lucide="chevron-right"></i>' +
      '<a href="browse.html">Browse items</a>' +
      '<i data-lucide="chevron-right"></i>' +
      '<span class="breadcrumbs__current" aria-current="page">' +
      API.escapeHtml(current) +
      "</span>" +
      "</nav>"
    );
  }

  function renderNotFound() {
    document.title = "Listing not found — Campus Lost & Found";
    root.innerHTML =
      breadcrumbs("Listing not found") +
      '<div class="empty-state not-found-wrap">' +
      '<span class="empty-state__icon"><i data-lucide="search-x"></i></span>' +
      "<h1>We couldn\u2019t find that listing</h1>" +
      "<p>It may have been removed, returned to its owner, or the link might be incomplete. Fresh items are added to the board every day.</p>" +
      '<div class="empty-state__actions">' +
      '<a class="btn btn--primary" href="browse.html"><i data-lucide="layout-grid"></i>Browse all items</a>' +
      '<a class="btn btn--secondary" href="report-lost.html"><i data-lucide="plus"></i>Report a lost item</a>' +
      "</div></div>";
    API.refreshIcons(root);
  }

  function fact(icon, label, value) {
    return (
      "<div><dt><i data-lucide=\"" +
      icon +
      "\"></i>" +
      API.escapeHtml(label) +
      "</dt><dd>" +
      API.escapeHtml(value) +
      "</dd></div>"
    );
  }

  function relatedItems(current) {
    var others = API.getItems().filter(function (entry) {
      return entry.id !== current.id;
    });
    var sorted = others.sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    var matches = sorted.filter(function (entry) {
      return entry.category === current.category;
    });
    var selected = matches.slice(0, 3);
    if (selected.length < 3) {
      sorted.forEach(function (entry) {
        if (
          selected.length < 3 &&
          !selected.some(function (existing) {
            return existing.id === entry.id;
          })
        ) {
          selected.push(entry);
        }
      });
    }
    return selected.slice(0, 3);
  }

  function renderDetails(options) {
    if (!item) {
      renderNotFound();
      return;
    }

    var category = API.getCategory(item.category);
    var reunited = item.status === "reunited";
    var image = API.safeImageSrc(item.image);
    var contactLabel = item.type === "found" ? "Contact Finder" : "Contact Owner";
    var related = relatedItems(item);

    document.title = item.name + " — Campus Lost & Found";

    var mediaMarkup = image
      ? '<img src="' +
        API.escapeHtml(image) +
        '" alt="' +
        API.escapeHtml(item.name) +
        '">'
      : '<div class="item-media-placeholder" role="img" aria-label="' +
        API.escapeHtml(category.label + " item") +
        '"><i data-lucide="' +
        category.icon +
        '"></i></div>';

    var zoomButton = image
      ? '<button class="detail-media__zoom" type="button" data-zoom><i data-lucide="maximize-2"></i><span>View full image</span></button>'
      : "";

    var reunitedBanner = reunited
      ? '<div class="reunited-banner"><i data-lucide="check-circle"></i><span>This item has been reunited with its owner. The listing stays up as a success story.</span></div>'
      : "";

    var relatedMarkup = related.length
      ? '<section class="similar-section" aria-labelledby="similar-heading">' +
        '<div class="section__head">' +
        "<div><span class=\"eyebrow\">Still looking?</span><h2 id=\"similar-heading\">You might also recognize</h2></div>" +
        '<a class="link-arrow" href="browse.html">Browse all items <i data-lucide="arrow-right"></i></a>' +
        "</div>" +
        '<div class="item-grid">' +
        related.map(API.renderItemCard).join("") +
        "</div></section>"
      : "";

    root.innerHTML =
      breadcrumbs(item.name) +
      '<div class="detail-layout">' +
      '<div class="detail-media">' +
      mediaMarkup +
      '<div class="detail-media__badges">' +
      '<span class="badge badge--' +
      item.type +
      '">' +
      API.typeLabel(item.type) +
      "</span>" +
      (reunited
        ? '<span class="badge badge--reunited"><i data-lucide="check"></i>Reunited</span>'
        : "") +
      "</div>" +
      zoomButton +
      "</div>" +
      '<aside class="detail-sidebar">' +
      '<div class="summary-card">' +
      '<div class="summary-card__top">' +
      '<div class="summary-card__badges">' +
      '<span class="chip"><i data-lucide="' +
      category.icon +
      '"></i>' +
      API.escapeHtml(category.label) +
      "</span>" +
      '<span class="badge badge--' +
      (reunited ? "reunited" : item.type) +
      '">' +
      (reunited ? "Reunited" : API.typeLabel(item.type)) +
      "</span>" +
      "</div>" +
      "</div>" +
      "<h1>" +
      API.escapeHtml(item.name) +
      "</h1>" +
      '<div class="summary-meta">' +
      '<span><i data-lucide="map-pin"></i>' +
      API.escapeHtml(item.location) +
      "</span>" +
      "<span><i data-lucide=\"calendar\"></i>" +
      API.escapeHtml(API.dateLabelFor(item.type)) +
      ": " +
      API.escapeHtml(API.formatDate(item.date, "long")) +
      "</span>" +
      '<span><i data-lucide="clock"></i>Reported on ' +
      API.escapeHtml(API.formatDate(item.createdAt)) +
      "</span>" +
      "</div>" +
      '<div class="summary-actions">' +
      '<button class="btn btn--primary" type="button" data-contact><i data-lucide="message-circle"></i>' +
      contactLabel +
      "</button>" +
      '<button class="btn btn--secondary" type="button" data-share><i data-lucide="share-2"></i>Share listing</button>' +
      "</div>" +
      '<p class="contact-note"><i data-lucide="lock"></i>Contact details stay hidden until you choose to connect.</p>' +
      reunitedBanner +
      '<div class="reporter-row">' +
      '<span class="avatar">' +
      API.escapeHtml(API.initials(item.contact.name)) +
      "</span>" +
      '<div class="reporter-row__copy"><strong>Reported by ' +
      API.escapeHtml(API.firstName(item.contact.name)) +
      "</strong><span>" +
      (item.type === "found" ? "Finder" : "Owner") +
      " \u00B7 Posted " +
      API.escapeHtml(API.timeAgo(item.createdAt)) +
      "</span></div>" +
      "</div>" +
      '<div class="manage-block">' +
      '<span class="manage-block__title">Manage this listing</span>' +
      '<div class="manage-actions">' +
      '<button class="manage-link" type="button" data-toggle-status><i data-lucide="' +
      (reunited ? "rotate-ccw" : "check-circle") +
      '"></i>' +
      (reunited ? "Mark as active again" : "Mark as reunited") +
      "</button>" +
      '<button class="manage-link manage-link--danger" type="button" data-delete><i data-lucide="trash-2"></i>Delete listing</button>' +
      "</div></div>" +
      "</div>" +
      '<div class="safety-card">' +
      '<h2><i data-lucide="shield-check"></i>Safety first</h2>' +
      "<ul>" +
      "<li>Meet in a busy, well-lit campus spot such as the library or student union.</li>" +
      "<li>Ask for a detail only the owner would know before handing an item over.</li>" +
      "<li>Never share OTPs, passwords or make a payment to recover an item.</li>" +
      "<li>For urgent help, contact campus security or the student services office.</li>" +
      "</ul></div>" +
      "</aside>" +
      '<section class="detail-card detail-card--description" aria-labelledby="about-heading">' +
      '<h2 id="about-heading"><i data-lucide="align-left"></i>About this item</h2>' +
      '<p class="detail-description">' +
      API.escapeHtml(item.description) +
      "</p>" +
      "</section>" +
      '<section class="detail-card detail-card--facts" aria-labelledby="facts-heading">' +
      '<h2 id="facts-heading"><i data-lucide="list-tree"></i>Item details</h2>' +
      '<dl class="detail-facts">' +
      fact("layout-grid", "Category", category.label) +
      fact(
        "arrow-down-left",
        "Listing type",
        item.type === "found" ? "Found item" : "Lost item"
      ) +
      fact("badge-check", "Status", reunited ? "Reunited" : "Active listing") +
      fact("map-pin", "Location", item.location) +
      fact(
        "calendar-days",
        API.dateLabelFor(item.type),
        API.formatDate(item.date, "long")
      ) +
      fact("calendar", "Reported on", API.formatDate(item.createdAt)) +
      "</dl>" +
      "</section>" +
      "</div>" +
      relatedMarkup;

    API.refreshIcons(root);
    bindActions();

    if (options && options.focusStatus) {
      var statusButton = root.querySelector("[data-toggle-status]");
      if (statusButton) {
        statusButton.focus({ preventScroll: true });
      }
    }
  }

  function toggleStatus() {
    if (!item) return;
    var nextStatus = item.status === "reunited" ? "active" : "reunited";
    try {
      API.updateItem(item.id, { status: nextStatus });
      item = API.getItemById(item.id);
      API.showToast(
        nextStatus === "reunited"
          ? "Wonderful — this item is marked as reunited."
          : "Listing is active again.",
        "success"
      );
      renderDetails({ focusStatus: true });
    } catch (error) {
      API.showToast(
        error && error.message ? error.message : "Could not update this listing.",
        "error"
      );
    }
  }

  function shareListing() {
    var url = window.location.href;
    if (navigator.share) {
      navigator
        .share({
          title: item.name + " — Campus Lost & Found",
          text:
            (item.type === "found" ? "Found: " : "Lost: ") +
            item.name +
            " at " +
            item.location,
          url: url
        })
        .catch(function (error) {
          if (error && error.name === "AbortError") return;
          copyListingLink(url);
        });
      return;
    }
    copyListingLink(url);
  }

  function copyListingLink(url) {
    API.copyToClipboard(url).then(function (ok) {
      API.showToast(
        ok ? "Listing link copied to your clipboard." : "Could not copy the link.",
        ok ? "success" : "error"
      );
    });
  }

  function confirmDelete() {
    if (!item) return;
    API.openConfirmModal({
      title: "Delete this listing?",
      message:
        "\u201C" +
        item.name +
        "\u201D will be permanently removed from the board. This action cannot be undone.",
      confirmLabel: "Delete listing",
      cancelLabel: "Keep listing",
      tone: "danger",
      icon: "trash-2",
      onConfirm: function () {
        API.deleteItem(item.id);
        API.setFlash("The listing has been deleted.", "info");
        window.location.assign("browse.html");
      }
    });
  }

  function bindActions() {
    var contactButton = root.querySelector("[data-contact]");
    if (contactButton) {
      contactButton.addEventListener("click", function () {
        API.openContactModal(item);
      });
    }

    var shareButton = root.querySelector("[data-share]");
    if (shareButton) shareButton.addEventListener("click", shareListing);

    var zoomButton = root.querySelector("[data-zoom]");
    if (zoomButton) {
      zoomButton.addEventListener("click", function () {
        API.openImageModal(item.image, "Full size photo of " + item.name);
      });
    }

    var statusButton = root.querySelector("[data-toggle-status]");
    if (statusButton) statusButton.addEventListener("click", toggleStatus);

    var deleteButton = root.querySelector("[data-delete]");
    if (deleteButton) deleteButton.addEventListener("click", confirmDelete);
  }

  function init() {
    root = document.querySelector("[data-details-root]");
    if (!root) return;
    var id = API.getQueryParam("id");
    item = id ? API.getItemById(id) : null;
    renderDetails();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
