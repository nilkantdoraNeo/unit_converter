(function () {
  "use strict";

  var catalog = Array.isArray(window.UNIT_CATALOG) ? window.UNIT_CATALOG : [];
  var converterBySlug = {};
  catalog.forEach(function (item) {
    converterBySlug[item.slug] = item;
  });

  var root = document.documentElement;
  var themeToggleButton = document.getElementById("theme-toggle");
  var searchInput = document.getElementById("converter-search");
  var searchStatus = document.getElementById("search-status");
  var converterGrid = document.getElementById("converter-grid");
  var favoriteList = document.getElementById("favorite-list");
  var favoriteEmpty = document.getElementById("favorite-empty");
  var frequentList = document.getElementById("frequent-list");
  var recentList = document.getElementById("recent-list");
  var frequentEmpty = document.getElementById("frequent-empty");
  var recentEmpty = document.getElementById("recent-empty");
  var azList = document.getElementById("az-list");
  var recentPagination = document.getElementById("recent-pagination");
  var recentPrevButton = document.getElementById("recent-prev");
  var recentNextButton = document.getElementById("recent-next");
  var recentPageInfo = document.getElementById("recent-page-info");
  var recentPageSize = 5;
  var recentCurrentPage = 1;
  var accentMap = {
    length: ["#5B6CFF", "#7F88FF"],
    weight: ["#FF8E3C", "#FFB05A"],
    temperature: ["#FF4F86", "#FF7B58"],
    area: ["#00A9CE", "#4BC6EE"],
    volume: ["#5DAA40", "#8BCE5A"],
    speed: ["#FF5B56", "#FF9A3E"],
    time: ["#1E8CFF", "#56A7FF"],
    "digital-storage": ["#6A5BFF", "#8B76FF"],
    pressure: ["#9156FF", "#B27AFF"],
    energy: ["#FF735A", "#FFB35A"],
    power: ["#4C81FF", "#77A2FF"],
    angle: ["#00B6B0", "#5AD8CF"],
    frequency: ["#5B59E3", "#8E8AFF"],
    force: ["#CC5DFF", "#E18CFF"],
    "data-transfer": ["#2E9BFF", "#5CC6FF"],
    "fuel-economy": ["#37B56A", "#73D892"]
  };

  function converterHref(slug) {
    return "/converter/?type=" + encodeURIComponent(slug);
  }

  function getBadgeGradient(slug) {
    var colors = accentMap[slug] || ["#6B7280", "#9CA3AF"];
    return "linear-gradient(140deg, " + colors[0] + ", " + colors[1] + ")";
  }

  function getAbbr(text) {
    return (text || "")
      .split(" ")
      .map(function (part) { return part ? part.charAt(0) : ""; })
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  function updateThemeButtonLabel() {
    var darkModeActive = root.classList.contains("dark");
    themeToggleButton.textContent = darkModeActive ? "Switch to Light" : "Switch to Dark";
  }

  function setTheme(nextTheme) {
    if (nextTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("unitConverterTheme", nextTheme);
    } catch (error) {
      console.error("Unable to save theme preference:", error);
    }
    updateThemeButtonLabel();
  }

  function readJsonStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      var parsed = JSON.parse(raw);
      return parsed || fallback;
    } catch (error) {
      console.error("Failed to parse storage key:", key, error);
      return fallback;
    }
  }

  function formatNumber(value) {
    if (!Number.isFinite(value)) {
      return "";
    }
    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 10
    }).format(value);
  }

  function renderConverterGrid(query) {
    var normalizedQuery = (query || "").trim().toLowerCase();
    var filtered = catalog.filter(function (converter) {
      if (!normalizedQuery) {
        return true;
      }
      var searchSpace = [
        converter.name,
        converter.description,
        (converter.keywords || []).join(" "),
        (converter.units || []).map(function (unit) { return unit.label + " " + unit.symbol; }).join(" ")
      ].join(" ").toLowerCase();
      return searchSpace.indexOf(normalizedQuery) > -1;
    });

    converterGrid.innerHTML = "";
    filtered.forEach(function (converter) {
      var card = document.createElement("a");
      card.href = converterHref(converter.slug);
      card.className = "converter-tile rounded-3xl p-5";
      card.innerHTML =
        '<div class="flex items-start justify-between gap-3">' +
        '<span class="icon-badge text-sm font-bold text-white" style="background:' + getBadgeGradient(converter.slug) + '">' + getAbbr(converter.name) + "</span>" +
        '<span class="rounded-full border border-slate-300 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">Tool</span>' +
        "</div>" +
        '<h3 class="mt-4 text-xl font-semibold">' + converter.name + "</h3>" +
        '<p class="mt-2 text-sm text-slate-600 dark:text-slate-300">' + converter.description + "</p>" +
        '<p class="mt-4 text-xs font-medium uppercase tracking-wide text-primary">Open Converter</p>';
      converterGrid.appendChild(card);
    });

    if (normalizedQuery) {
      searchStatus.textContent = filtered.length + " result" + (filtered.length === 1 ? "" : "s");
    } else {
      searchStatus.textContent = catalog.length + " converters";
    }
  }

  function renderFavorites() {
    var favorites = readJsonStorage("unitConverterFavorites", []);
    favoriteList.innerHTML = "";
    var validFavorites = favorites.filter(function (slug) {
      return Boolean(converterBySlug[slug]);
    });

    if (!validFavorites.length) {
      favoriteEmpty.classList.remove("hidden");
      return;
    }

    favoriteEmpty.classList.add("hidden");
    validFavorites.forEach(function (slug) {
      var converter = converterBySlug[slug];
      var listItem = document.createElement("li");
      listItem.className = "converter-tile rounded-2xl p-3";
      listItem.innerHTML =
        '<a href="' + converterHref(slug) + '" class="flex items-center justify-between gap-3">' +
        '<span class="flex items-center gap-2">' +
        '<span class="icon-badge h-9 w-9 text-xs font-bold text-white" style="background:' + getBadgeGradient(converter.slug) + '">' + getAbbr(converter.name) + "</span>" +
        '<span class="font-medium text-slate-800 dark:text-slate-100">' + converter.name + "</span>" +
        "</span>" +
        '<span class="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">Favorite</span>' +
        "</a>";
      favoriteList.appendChild(listItem);
    });
  }

  function renderFrequentlyUsed() {
    var usageMap = readJsonStorage("unitConverterFrequentlyUsed", {});
    var entries = Object.keys(usageMap)
      .map(function (slug) {
        return { slug: slug, count: usageMap[slug] };
      })
      .filter(function (item) {
        return converterBySlug[item.slug];
      })
      .sort(function (a, b) {
        return b.count - a.count;
      })
      .slice(0, 8);

    frequentList.innerHTML = "";
    if (!entries.length) {
      frequentEmpty.classList.remove("hidden");
      return;
    }

    frequentEmpty.classList.add("hidden");
    entries.forEach(function (item) {
      var converter = converterBySlug[item.slug];
      var listItem = document.createElement("li");
      listItem.className = "converter-tile rounded-2xl p-3";
      listItem.innerHTML =
        '<a href="' + converterHref(item.slug) + '" class="flex items-center justify-between gap-3">' +
        '<span class="flex items-center gap-2">' +
        '<span class="icon-badge h-9 w-9 text-xs font-bold text-white" style="background:' + getBadgeGradient(converter.slug) + '">' + getAbbr(converter.name) + "</span>" +
        '<span class="font-medium text-slate-800 dark:text-slate-100">' + converter.name + "</span>" +
        "</span>" +
        '<span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary dark:bg-blue-900/30">Used ' + item.count + "x</span>" +
        "</a>";
      frequentList.appendChild(listItem);
    });
  }

  function renderRecentConversions() {
    var recent = readJsonStorage("unitConverterRecent", []);
    recentList.innerHTML = "";

    if (!recent.length) {
      recentEmpty.classList.remove("hidden");
      recentPagination.classList.add("hidden");
      recentPagination.classList.remove("flex");
      recentPageInfo.textContent = "";
      return;
    }

    var totalPages = Math.ceil(recent.length / recentPageSize);
    if (recentCurrentPage > totalPages) {
      recentCurrentPage = totalPages;
    }
    if (recentCurrentPage < 1) {
      recentCurrentPage = 1;
    }

    var startIndex = (recentCurrentPage - 1) * recentPageSize;
    var endIndex = startIndex + recentPageSize;

    recentEmpty.classList.add("hidden");

    recent.slice(startIndex, endIndex).forEach(function (entry) {
      var item = document.createElement("li");
      item.className = "converter-tile rounded-2xl p-3";

      var converter = converterBySlug[entry.category];
      var categoryLabel = converter ? converter.name : "Converter";
      var entryHref = converter ? converterHref(entry.category) : "/converter/";
      var inputValue = formatNumber(Number(entry.input));
      var outputValue = formatNumber(Number(entry.output));
      var convertedAt = entry.timestamp ? new Date(entry.timestamp).toLocaleString() : "";

      item.innerHTML =
        '<a href="' + entryHref + '" class="block">' +
        '<p class="text-sm font-semibold text-slate-800 dark:text-slate-100">' + categoryLabel + " Converter</p>" +
        '<p class="mt-1 text-sm text-slate-600 dark:text-slate-300">' + inputValue + " " + entry.from + " -> " + outputValue + " " + entry.to + "</p>" +
        '<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">' + convertedAt + "</p>" +
        "</a>";
      recentList.appendChild(item);
    });

    if (totalPages > 1) {
      recentPagination.classList.remove("hidden");
      recentPagination.classList.add("flex");
    } else {
      recentPagination.classList.add("hidden");
      recentPagination.classList.remove("flex");
    }

    recentPageInfo.textContent = "Page " + recentCurrentPage + " of " + totalPages;
    recentPrevButton.disabled = recentCurrentPage <= 1;
    recentNextButton.disabled = recentCurrentPage >= totalPages;
  }

  function renderAZDirectory() {
    azList.innerHTML = "";
    var sorted = catalog.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });

    sorted.forEach(function (converter) {
      var link = document.createElement("a");
      link.href = converterHref(converter.slug);
      link.className = "converter-tile rounded-2xl px-3 py-3 text-sm font-medium transition hover:border-primary hover:text-primary";
      link.textContent = converter.name + " Converter";
      azList.appendChild(link);
    });
  }

  themeToggleButton.addEventListener("click", function () {
    setTheme(root.classList.contains("dark") ? "light" : "dark");
  });

  searchInput.addEventListener("input", function () {
    renderConverterGrid(searchInput.value);
  });

  recentPrevButton.addEventListener("click", function () {
    if (recentCurrentPage > 1) {
      recentCurrentPage -= 1;
      renderRecentConversions();
    }
  });

  recentNextButton.addEventListener("click", function () {
    var recent = readJsonStorage("unitConverterRecent", []);
    var totalPages = Math.ceil(recent.length / recentPageSize);
    if (recentCurrentPage < totalPages) {
      recentCurrentPage += 1;
      renderRecentConversions();
    }
  });

  updateThemeButtonLabel();
  renderConverterGrid("");
  renderAZDirectory();
  renderFavorites();
  renderFrequentlyUsed();
  renderRecentConversions();
})();
