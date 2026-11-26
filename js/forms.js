/* ==========================================================================
   Campus Lost & Found — Report forms
   Shared by report-lost.html and report-found.html.
   ========================================================================== */
(function () {
  "use strict";

  var API = window.CampusLF;
  if (!API) return;

  var form;
  var type = "lost";
  var state = { imageData: "", imageName: "", processing: false, submitting: false };
  var elements = {};
  var uploadElements = {};

  function todayString() {
    var date = new Date();
    return (
      date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0")
    );
  }

  function valueOf(id) {
    var field = document.getElementById(id);
    return field ? String(field.value || "").trim() : "";
  }

  function setFieldError(fieldName, message) {
    var wrapper = form.querySelector('[data-field="' + fieldName + '"]');
    if (!wrapper) return;
    wrapper.classList.toggle("has-error", Boolean(message));
    var error = wrapper.querySelector("[data-error]");
    if (error) error.textContent = message || "";
    var control = wrapper.querySelector("input, select, textarea");
    if (control) {
      if (message) control.setAttribute("aria-invalid", "true");
      else control.removeAttribute("aria-invalid");
    }
  }

  function clearAllErrors() {
    form.querySelectorAll("[data-field]").forEach(function (wrapper) {
      setFieldError(wrapper.getAttribute("data-field"), "");
    });
    showUploadError("");
  }

  function showUploadError(message) {
    if (!uploadElements.error) return;
    uploadElements.error.textContent = message || "";
    uploadElements.error.classList.toggle("is-visible", Boolean(message));
  }

  function validate() {
    clearAllErrors();

    var name = valueOf("item-name");
    var category = valueOf("item-category");
    var date = valueOf("item-date");
    var location = valueOf("item-location");
    var description = valueOf("item-description");
    var contactName = valueOf("contact-name");
    var email = valueOf("contact-email");
    var phone = valueOf("contact-phone");
    var consent = document.getElementById("confirm-accurate");
    var errors = {};

    if (name.length < 3) {
      errors.name = "Please enter an item name with at least 3 characters.";
    } else if (name.length > 80) {
      errors.name = "Please keep the item name under 80 characters.";
    }

    if (!category) errors.category = "Choose the category that fits best.";

    if (!date) {
      errors.date = "Please select a date.";
    } else if (date > todayString()) {
      errors.date = "The date cannot be in the future.";
    }

    if (location.length < 3) {
      errors.location = "Add a campus location with at least 3 characters.";
    }

    if (description.length < 15) {
      errors.description = "Add a little more detail (at least 15 characters).";
    }

    if (contactName.length < 2) {
      errors.contactName = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = "Enter a valid email address, e.g. name@campus.edu.";
    }

    var digitCount = phone.replace(/\D/g, "").length;
    if (!phone || !/^[+\d\s().-]+$/.test(phone) || digitCount < 10 || digitCount > 15) {
      errors.phone = "Enter a valid phone number with 10–15 digits.";
    }

    if (!consent || !consent.checked) {
      errors.consent = "Please confirm the details are accurate before publishing.";
    }

    var firstInvalid = null;
    Object.keys(errors).forEach(function (key) {
      setFieldError(key, errors[key]);
      if (!firstInvalid) firstInvalid = key;
    });

    if (firstInvalid) {
      var wrapper = form.querySelector('[data-field="' + firstInvalid + '"]');
      var control = wrapper
        ? wrapper.querySelector("input, select, textarea")
        : null;
      if (control) {
        control.focus();
        control.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      API.showToast("Please fix the highlighted fields and try again.", "error");
      return false;
    }

    return true;
  }

  /* ----------------------------------------------------------------------
     Image upload & compression
     ---------------------------------------------------------------------- */
  function readFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        resolve(String(reader.result || ""));
      };
      reader.onerror = function () {
        reject(new Error("We could not read that photo. Please try another file."));
      };
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var image = new Image();
      image.onload = function () {
        resolve(image);
      };
      image.onerror = function () {
        reject(new Error("That photo could not be opened. Try a JPG or PNG file."));
      };
      image.src = src;
    });
  }

  async function compressPhoto(file) {
    var allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      throw new Error("Please upload a JPG, PNG or WebP image.");
    }
    if (file.size > 10 * 1024 * 1024) {
      throw new Error("That photo is larger than 10 MB. Please choose a smaller one.");
    }

    var dataUrl = await readFile(file);
    var image = await loadImage(dataUrl);

    var maxDimension = 1400;
    var scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
    var width = Math.max(1, Math.round(image.width * scale));
    var height = Math.max(1, Math.round(image.height * scale));
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    var quality = 0.82;
    var compressed = canvas.toDataURL("image/jpeg", quality);
    while (compressed.length > 3500000 && quality > 0.45) {
      quality -= 0.12;
      compressed = canvas.toDataURL("image/jpeg", quality);
    }

    if (compressed.length > 4000000) {
      throw new Error("This photo is still too large. Please choose a smaller image.");
    }

    return compressed;
  }

  function updatePreviewMedia() {
    if (!elements.previewMedia) return;
    if (state.imageData) {
      var image = document.createElement("img");
      image.src = state.imageData;
      image.alt = "Photo preview for " + (valueOf("item-name") || "your item");
      elements.previewMedia.replaceChildren(image);
    } else {
      var category = getSelectedCategory();
      elements.previewMedia.innerHTML =
        '<div class="item-media-placeholder" role="img" aria-label="Category placeholder">' +
        '<i data-lucide="' + category.icon + '"></i></div>';
      API.refreshIcons(elements.previewMedia);
    }
  }

  function renderImagePreview() {
    if (!uploadElements.zone) return;

    if (state.imageData) {
      uploadElements.zone.classList.add("has-preview");
      uploadElements.empty.hidden = true;
      uploadElements.preview.hidden = false;
      uploadElements.image.src = state.imageData;
      uploadElements.image.alt = "Selected photo: " + (state.imageName || "item photo");
      uploadElements.filename.textContent = state.imageName || "Photo added";
    } else {
      uploadElements.zone.classList.remove("has-preview");
      uploadElements.empty.hidden = false;
      uploadElements.preview.hidden = true;
      uploadElements.image.removeAttribute("src");
      uploadElements.filename.textContent = "";
    }

    updatePreviewMedia();
  }

  async function handleFile(file) {
    if (!file) return;
    state.processing = true;
    showUploadError("");

    try {
      var compressed = await compressPhoto(file);
      state.imageData = compressed;
      state.imageName = file.name;
      renderImagePreview();
      API.showToast("Photo added to your listing.", "success", 2800);
    } catch (error) {
      state.imageData = "";
      state.imageName = "";
      renderImagePreview();
      showUploadError(error.message || "That photo could not be added. Try another.");
      API.showToast(error.message || "That photo could not be added.", "error");
    } finally {
      state.processing = false;
      if (elements.fileInput) elements.fileInput.value = "";
    }
  }

  function removeImage() {
    state.imageData = "";
    state.imageName = "";
    if (elements.fileInput) elements.fileInput.value = "";
    renderImagePreview();
    showUploadError("");
  }

  /* ----------------------------------------------------------------------
     Live preview
     ---------------------------------------------------------------------- */
  function getSelectedCategory() {
    var id = valueOf("item-category");
    return API.getCategory(id || "others");
  }

  function updateLivePreview() {
    if (!elements.previewName) return;

    var name = valueOf("item-name");
    var location = valueOf("item-location");
    var date = valueOf("item-date");
    var category = getSelectedCategory();
    var categorySelected = Boolean(valueOf("item-category"));

    elements.previewName.textContent = name || "Your item name";
    elements.previewName.classList.toggle("is-placeholder", !name);
    elements.previewLocation.textContent = location || "Location";
    elements.previewCategory.textContent = categorySelected
      ? category.label
      : "Category";

    elements.previewDate.textContent = date
      ? (type === "lost" ? "Lost " : "Found ") + API.formatDate(date)
      : (type === "lost" ? "Date lost" : "Date found");

    if (elements.previewBadge) {
      elements.previewBadge.className = "badge badge--" + type;
      elements.previewBadge.textContent = API.typeLabel(type);
    }

    if (elements.charCount) {
      var length = valueOf("item-description").length;
      elements.charCount.textContent = length + " / 500";
      elements.charCount.classList.toggle("is-near-limit", length >= 450);
    }

    if (!state.imageData) updatePreviewMedia();
  }

  /* ----------------------------------------------------------------------
     Contact helpers
     ---------------------------------------------------------------------- */
  function readSavedContact() {
    try {
      var raw = window.localStorage.getItem(API.STORAGE.contact);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function prefillContact() {
    var saved = readSavedContact();
    if (!saved) return;
    if (!valueOf("contact-name") && saved.name)
      document.getElementById("contact-name").value = saved.name;
    if (!valueOf("contact-email") && saved.email)
      document.getElementById("contact-email").value = saved.email;
    if (!valueOf("contact-phone") && saved.phone)
      document.getElementById("contact-phone").value = saved.phone;
  }

  function saveContactPreference(contact) {
    var remember = document.getElementById("remember-contact");
    try {
      if (remember && remember.checked) {
        window.localStorage.setItem(API.STORAGE.contact, JSON.stringify(contact));
      } else {
        window.localStorage.removeItem(API.STORAGE.contact);
      }
    } catch (error) {
      /* Remembering contact details is optional. */
    }
  }

  /* ----------------------------------------------------------------------
     Submission
     ---------------------------------------------------------------------- */
  function setSubmitting(loading) {
    state.submitting = loading;
    if (!elements.submitButton) return;
    elements.submitButton.disabled = loading;
    elements.submitButton.classList.toggle("is-loading", loading);
    if (loading) {
      elements.submitButton.innerHTML =
        '<span class="spinner"></span> Publishing\u2026';
    } else {
      elements.submitButton.innerHTML =
        '<i data-lucide="send"></i> Publish listing';
      API.refreshIcons(elements.submitButton);
    }
  }

  function buildItem() {
    var contact = {
      name: valueOf("contact-name"),
      email: valueOf("contact-email"),
      phone: valueOf("contact-phone")
    };
    return {
      id: API.createId(),
      type: type,
      name: valueOf("item-name"),
      category: valueOf("item-category"),
      description: valueOf("item-description"),
      location: valueOf("item-location"),
      date: valueOf("item-date"),
      image: state.imageData,
      contact: contact,
      createdAt: new Date().toISOString(),
      status: "active"
    };
  }

  function showSuccess(item) {
    var category = API.getCategory(item.category);
    var heading =
      type === "lost"
        ? "Your lost item is now on the board."
        : "Your found item is now on the board.";
    var copy =
      type === "lost"
        ? "Keep an eye on your listing. If someone recognizes the item, your contact details will be one click away."
        : "Thank you for keeping it safe. The owner can now reach you through the contact button on your listing.";

    elements.successHeading.textContent = heading;
    elements.successText.textContent = copy;
    elements.successLink.href = "item-details.html?id=" + encodeURIComponent(item.id);
    elements.successLink.innerHTML =
      '<i data-lucide="external-link"></i>View my listing';

    var media = state.imageData
      ? '<img src="' + API.escapeHtml(state.imageData) + '" alt="">'
      : '<div class="item-media-placeholder" role="img" aria-label="' +
        API.escapeHtml(category.label) +
        ' item"><i data-lucide="' +
        category.icon +
        '"></i></div>';

    elements.successSummary.innerHTML =
      media +
      "<div><strong>" +
      API.escapeHtml(item.name) +
      "</strong><span>" +
      API.escapeHtml(category.label) +
      " \u00B7 " +
      API.typeLabel(type) +
      "</span></div>";

    form.hidden = true;
    elements.successPanel.hidden = false;
    elements.layout.classList.add("is-success");
    if (elements.previewLabel) elements.previewLabel.textContent = "Published listing";

    API.clearToasts();
    API.refreshIcons(elements.successPanel);
    API.showToast("Listing published successfully.", "success");

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(function () {
      elements.successPanel.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "center"
      });
      elements.successHeading.focus({ preventScroll: true });
    }, 60);
  }

  function resetForm() {
    form.reset();
    API.clearToasts();
    state.imageData = "";
    state.imageName = "";
    state.processing = false;
    clearAllErrors();
    renderImagePreview();
    if (elements.charCount) elements.charCount.textContent = "0 / 500";
    if (elements.previewLabel) elements.previewLabel.textContent = "Live listing preview";
    elements.layout.classList.remove("is-success");
    elements.successPanel.hidden = true;
    form.hidden = false;
    prefillContact();
    updateLivePreview();
    setSubmitting(false);
    var nameField = document.getElementById("item-name");
    if (nameField) {
      nameField.focus();
      nameField.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function initUpload() {
    elements.fileInput = document.getElementById("item-image");
    uploadElements.zone = document.querySelector("[data-upload]");
    uploadElements.empty = document.querySelector("[data-upload-empty]");
    uploadElements.preview = document.querySelector("[data-upload-preview]");
    uploadElements.image = document.querySelector("[data-upload-image]");
    uploadElements.filename = document.querySelector("[data-upload-filename]");
    uploadElements.error = document.querySelector("[data-upload-error]");

    if (!elements.fileInput || !uploadElements.zone) return;

    uploadElements.zone.addEventListener("click", function (event) {
      if (event.target.closest("[data-upload-remove]")) {
        removeImage();
        return;
      }
      if (event.target.closest("[data-upload-replace]")) {
        elements.fileInput.click();
        return;
      }
      if (!state.imageData) elements.fileInput.click();
    });

    elements.fileInput.addEventListener("change", function () {
      if (elements.fileInput.files && elements.fileInput.files[0]) {
        handleFile(elements.fileInput.files[0]);
      }
    });

    ["dragenter", "dragover"].forEach(function (eventName) {
      uploadElements.zone.addEventListener(eventName, function (event) {
        event.preventDefault();
        event.stopPropagation();
        uploadElements.zone.classList.add("is-dragover");
      });
    });

    ["dragleave", "dragend", "drop"].forEach(function (eventName) {
      uploadElements.zone.addEventListener(eventName, function (event) {
        event.preventDefault();
        event.stopPropagation();
        uploadElements.zone.classList.remove("is-dragover");
      });
    });

    uploadElements.zone.addEventListener("drop", function (event) {
      var files = event.dataTransfer ? event.dataTransfer.files : null;
      if (files && files[0]) handleFile(files[0]);
    });
  }

  function init() {
    form = document.querySelector("[data-report-form]");
    if (!form) return;

    type = form.getAttribute("data-type") === "found" ? "found" : "lost";
    elements.layout = document.querySelector("[data-form-layout]");
    elements.previewName = document.querySelector("[data-preview-name]");
    elements.previewCategory = document.querySelector("[data-preview-category]");
    elements.previewLocation = document.querySelector("[data-preview-location]");
    elements.previewDate = document.querySelector("[data-preview-date]");
    elements.previewBadge = document.querySelector("[data-preview-badge]");
    elements.previewMedia = document.querySelector("[data-preview-media]");
    elements.previewLabel = document.querySelector("[data-preview-label]");
    elements.charCount = document.querySelector("[data-char-count]");
    elements.submitButton = form.querySelector("[data-submit]");
    elements.successPanel = document.querySelector("[data-success-panel]");
    elements.successHeading = document.querySelector("[data-success-heading]");
    elements.successText = document.querySelector("[data-success-text]");
    elements.successSummary = document.querySelector("[data-success-summary]");
    elements.successLink = document.querySelector("[data-success-link]");

    var dateInput = document.getElementById("item-date");
    if (dateInput) dateInput.max = todayString();

    var datalist = document.querySelector("[data-campus-locations]");
    if (datalist) {
      datalist.innerHTML = API.CAMPUS_LOCATIONS.map(function (location) {
        return "<option value=\"" + API.escapeHtml(location) + "\"></option>";
      }).join("");
    }

    var reportAnother = document.querySelector("[data-report-another]");
    if (reportAnother) reportAnother.addEventListener("click", resetForm);

    prefillContact();
    initUpload();
    renderImagePreview();
    updateLivePreview();

    form.addEventListener("input", function (event) {
      var wrapper = event.target.closest("[data-field]");
      if (wrapper) setFieldError(wrapper.getAttribute("data-field"), "");
      updateLivePreview();
    });

    form.addEventListener("change", function (event) {
      var wrapper = event.target.closest("[data-field]");
      if (wrapper) setFieldError(wrapper.getAttribute("data-field"), "");
      updateLivePreview();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (state.submitting) return;
      if (state.processing) {
        API.showToast("Hold on — we are still preparing your photo.", "info");
        return;
      }
      if (!validate()) return;

      setSubmitting(true);
      var item = buildItem();

      window.setTimeout(function () {
        try {
          API.addItem(item);
          saveContactPreference(item.contact);
          setSubmitting(false);
          showSuccess(item);
        } catch (error) {
          setSubmitting(false);
          API.showToast(
            error && error.message
              ? error.message
              : "We could not save your listing. Please try again.",
            "error"
          );
        }
      }, 420);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
