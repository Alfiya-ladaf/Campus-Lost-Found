/* ==========================================================================
   Campus Lost & Found — Browse page
   Search, category filters, lost/found filters, sorting and URL sync.
   ========================================================================== */
(function () {
  "use strict";

  var API = window.CampusLF;
  if (!API) return;

  var state = {
    search: "",
    type: "all",
    category: "all",
    sort: "newest"
  };

  var elements = {};
  var searchTimer = null;

  function getItems() {
    return API.getItems().slice().sort(function (a, b) {
      var aDate = new Date(a.createdAt).getTime() || 0;
      var bDate = new Date(b.createdAt).getTime() || 0;
      return state.sort === "oldest" ? aDate - bDate : bDate - aDate;
    });
  }

  function categoryIcon(category) {
    return (
      '<i data-lucide="' + category.icon + '"></i>' + API.escapeHtml(category.label)
    );
  }

  function renderCategoryButtons() {
    if (!elements.categoryFilter) return;
    var html =
      '<button class="filter-chip" type="button" data-category="all" aria-pressed="true">' +
      '<i data-lucide="layout-grid"></i>All categories</button>';

    API.CATEGORIES.forEach(function (category) {
      html +=
        '<button class="filter-chip" type="button" data-category="' +
        category.id +
        '" aria-pressed="false">' +
        categoryIcon(category) +
        "</button>";
    });

    elements.categoryFilter.innerHTML = html;
    API.refreshIcons(elements.categoryFilter);

    elements.categoryFilter
      .querySelectorAll("[data-category]")
      .forEach(function (button) {
        button.addEventListener("click", function () {
          state.category = button.getAttribute("data-category");
          syncControls();
          render();
        });
      });
  }

  function syncControls() {
    elements.searchInput.value = state.search;

    if (elements.searchClear) {
      elements.searchClear.hidden = !state.search;
    }

    document.querySelectorAll("[data-type]").forEach(function (button) {
      button.setAttribute(
        "aria-pressed",
        String(button.getAttribute("data-type") === state.type)
      );
    });

    if (elements.categoryFilter) {
      elements.categoryFilter
        .querySelectorAll("[data-category]")
        .forEach(function (button) {
          button.setAttribute(
            "aria-pressed",
            String(button.getAttribute("data-category") === state.category)
          );
        });
    }

    if (elements.sortSelect) elements.sortSelect.value = state.sort;

    var hasFilters =
      state.search ||
      state.type !== "all" ||
      state.category !== "all" ||
      state.sort !== "newest";

    document.querySelectorAll("[data-clear-filters]").forEach(function (element) {
      if (element.matches("button")) {
        element.hidden = !hasFilters;
      }
    });
  }

  function matchesSearch(item, term) {
    if (!term) return true;
    var category = API.getCategory(item.category);
    var haystack = [
      item.name,
      item.description,
      item.location,
      category.label,
      API.typeLabel(item.type)
    ]
      .join(" ")
      .toLowerCase();
    return haystack.indexOf(term) !== -1;
  }

  function renderTypeCounts() {
    var allItems = API.getItems();
    var counts = {
      all: allItems.length,
      lost: allItems.filter(function (item) {
        return item.type === "lost";
      }).length,
      found: allItems.filter(function (item) {
        return item.type === "found";
      }).length
    };

    document.querySelectorAll("[data-type-count]").forEach(function (element) {
      var key = element.getAttribute("data-type-count");
      element.textContent = String(counts[key] || 0);
    });
  }

  function render() {
    var allItems = getItems();
    var term = state.search.trim().toLowerCase();

    var filtered = allItems.filter(function (item) {
      if (state.type !== "all" && item.type !== state.type) return false;
      if (state.category !== "all" && item.category !== state.category) return false;
      return matchesSearch(item, term);
    });

    renderTypeCounts();

    if (filtered.length) {
      elements.grid.innerHTML = filtered.map(API.renderItemCard).join("");
      elements.grid.hidden = false;
      elements.empty.hidden = true;
      API.refreshIcons(elements.grid);
    } else {
      elements.grid.innerHTML = "";
      elements.grid.hidden = true;
      elements.empty.hidden = false;
      API.refreshIcons(elements.empty);
    }

    if (elements.resultsText) {
      if (allItems.length === 0) {
        elements.resultsText.textContent = "No listings yet";
      } else if (filtered.length === allItems.length) {
        elements.resultsText.innerHTML =
          "Showing <strong>" +
          allItems.length +
          "</strong> " +
          (allItems.length === 1 ? "item" : "items") +
          " from the campus community";
      } else {
        elements.resultsText.innerHTML =
          "Showing <strong>" +
          filtered.length +
          "</strong> of " +
          allItems.length +
          " " +
          (allItems.length === 1 ? "item" : "items");
      }
    }

    updateEmptyCopy(allItems.length, filtered.length);
    syncControls();
    updateUrl();
  }

  function updateEmptyCopy(total, shown) {
    if (!elements.emptyTitle || !elements.emptyText) return;

    var clear = elements.empty.querySelector("[data-clear-filters]");
    var reports = elements.empty.querySelectorAll("[data-empty-report]");

    if (total === 0) {
      elements.emptyTitle.textContent = "Nothing on the board yet";
      elements.emptyText.textContent =
        "The lost and found board is waiting for its first report. Post an item and help the campus community.";
      if (clear) clear.hidden = true;
      reports.forEach(function (link) {
        link.hidden = false;
      });
    } else if (shown === 0) {
      elements.emptyTitle.textContent = "No matching items";
      elements.emptyText.textContent =
        "We could not find a match for this search and filter combination. Try a different keyword, category or type.";
      if (clear) clear.hidden = false;
      reports.forEach(function (link) {
        link.hidden = true;
      });
    }
  }

  function updateUrl() {
    try {
      var url = new URL(window.location.href);
      if (state.type !== "all") url.searchParams.set("type", state.type);
      else url.searchParams.delete("type");
      if (state.category !== "all")
        url.searchParams.set("category", state.category);
      else url.searchParams.delete("category");
      if (state.search.trim()) url.searchParams.set("q", state.search.trim());
      else url.searchParams.delete("q");
      if (state.sort !== "newest") url.searchParams.set("sort", state.sort);
      else url.searchParams.delete("sort");
      window.history.replaceState(null, "", url.toString());
    } catch (error) {
      /* Filtering still works if the URL cannot be updated. */
    }
  }

  function readUrlState() {
    var type = API.getQueryParam("type");
    var category = API.getQueryParam("category");
    var sort = API.getQueryParam("sort");
    var query = API.getQueryParam("q");

    if (type === "lost" || type === "found") state.type = type;
    if (
      category &&
      API.CATEGORIES.some(function (item) {
        return item.id === category;
      })
    ) {
      state.category = category;
    }
    if (sort === "oldest") state.sort = "oldest";
    if (query) state.search = query;
  }

  function resetFilters() {
    state.search = "";
    state.type = "all";
    state.category = "all";
    state.sort = "newest";
    if (elements.searchInput) elements.searchInput.value = "";
    render();
    if (elements.searchInput) elements.searchInput.focus();
  }

  function init() {
    elements.grid = document.querySelector("[data-browse-grid]");
    elements.empty = document.querySelector("[data-browse-empty]");
    elements.emptyTitle = document.querySelector("[data-empty-title]");
    elements.emptyText = document.querySelector("[data-empty-text]");
    elements.searchInput = document.querySelector("[data-search-input]");
    elements.searchClear = document.querySelector("[data-search-clear]");
    elements.categoryFilter = document.querySelector("[data-category-filter]");
    elements.sortSelect = document.querySelector("[data-sort-select]");
    elements.resultsText = document.querySelector("[data-results-text]");

    if (!elements.grid || !elements.empty || !elements.searchInput) return;

    readUrlState();
    renderCategoryButtons();

    document.querySelectorAll("[data-type]").forEach(function (button) {
      button.addEventListener("click", function () {
        state.type = button.getAttribute("data-type");
        render();
      });
    });

    elements.searchInput.addEventListener("input", function () {
      window.clearTimeout(searchTimer);
      var value = elements.searchInput.value;
      if (elements.searchClear) elements.searchClear.hidden = !value;
      searchTimer = window.setTimeout(function () {
        state.search = value;
        render();
      }, 130);
    });

    elements.searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        elements.searchInput.value = "";
        state.search = "";
        render();
      }
    });

    if (elements.searchClear) {
      elements.searchClear.addEventListener("click", function () {
        elements.searchInput.value = "";
        state.search = "";
        elements.searchInput.focus();
        render();
      });
    }

    if (elements.sortSelect) {
      elements.sortSelect.addEventListener("change", function () {
        state.sort = elements.sortSelect.value === "oldest" ? "oldest" : "newest";
        render();
      });
    }

    document.querySelectorAll("[data-clear-filters]").forEach(function (element) {
      element.addEventListener("click", resetFilters);
    });

    document.addEventListener("clf:items-changed", render);

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
