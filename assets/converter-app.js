(function () {
  "use strict";

  var catalog = Array.isArray(window.UNIT_CATALOG) ? window.UNIT_CATALOG : [];
  var converterBySlug = {};
  catalog.forEach(function (item) {
    converterBySlug[item.slug] = item;
  });

  var root = document.documentElement;
  var themeToggleButton = document.getElementById("theme-toggle");
  var converterTitle = document.getElementById("converter-title");
  var converterSubtitle = document.getElementById("converter-subtitle");
  var favoriteButton = document.getElementById("favorite-button");
  var inputField = document.getElementById("input-value");
  var fromSelect = document.getElementById("from-unit");
  var toSelect = document.getElementById("to-unit");
  var precisionSelect = document.getElementById("precision");
  var notationSelect = document.getElementById("notation");
  var swapButton = document.getElementById("swap-units");
  var outputValue = document.getElementById("output-value");
  var outputUnit = document.getElementById("output-unit");
  var formulaLine = document.getElementById("formula-line");
  var copyButton = document.getElementById("copy-result");
  var commonPairs = document.getElementById("common-pairs");
  var conversionTable = document.getElementById("conversion-table");
  var allUnitsList = document.getElementById("all-units-list");
  var learnHeading = document.getElementById("learn-heading");
  var learnBlock = document.getElementById("learn-block");
  var faqList = document.getElementById("faq-list");
  var relatedGrid = document.getElementById("related-grid");
  var seoDescription = document.querySelector('meta[name="description"]');
  var canonicalLink = document.querySelector('link[rel="canonical"]');

  var saveTimer = null;
  var lastSignature = "";
  var converter = null;

  function converterHref(slug) {
    return "/converter/?type=" + encodeURIComponent(slug);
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
      console.error("Storage read failed for key:", key, error);
      return fallback;
    }
  }

  function writeJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Storage write failed for key:", key, error);
    }
  }

  function formatNumber(value) {
    if (!Number.isFinite(value)) {
      return "";
    }

    var precision = Number(precisionSelect.value || 8);
    var notation = notationSelect.value || "standard";

    if (notation === "scientific") {
      return value.toExponential(Math.max(1, precision - 1));
    }

    var absolute = Math.abs(value);
    if (absolute > 0 && absolute < Math.pow(10, -precision)) {
      return value.toExponential(Math.max(1, precision - 1));
    }

    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits: precision
    }).format(value);
  }

  function getUnitMap(units) {
    var map = {};
    units.forEach(function (unit) {
      map[unit.value] = unit;
    });
    return map;
  }

  function toBase(value, unit) {
    if (typeof unit.toBase === "function") {
      return unit.toBase(value);
    }
    return value * unit.factor;
  }

  function fromBase(baseValue, unit) {
    if (typeof unit.fromBase === "function") {
      return unit.fromBase(baseValue);
    }
    return baseValue / unit.factor;
  }

  function convert(inputNumber, fromUnit, toUnit) {
    var baseValue = toBase(inputNumber, fromUnit);
    return fromBase(baseValue, toUnit);
  }

  function incrementFrequentlyUsed(slug) {
    var usageMap = readJsonStorage("unitConverterFrequentlyUsed", {});
    usageMap[slug] = Number(usageMap[slug] || 0) + 1;
    writeJsonStorage("unitConverterFrequentlyUsed", usageMap);
  }

  function syncFavoriteState() {
    var favorites = readJsonStorage("unitConverterFavorites", []);
    var isFavorite = favorites.indexOf(converter.slug) > -1;
    favoriteButton.textContent = isFavorite ? "Remove Favorite" : "Add Favorite";
    favoriteButton.classList.toggle("bg-amber-50", isFavorite);
    favoriteButton.classList.toggle("text-amber-700", isFavorite);
    favoriteButton.classList.toggle("border-amber-300", isFavorite);
  }

  function toggleFavorite() {
    var favorites = readJsonStorage("unitConverterFavorites", []);
    var index = favorites.indexOf(converter.slug);
    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(converter.slug);
    }
    writeJsonStorage("unitConverterFavorites", favorites);
    syncFavoriteState();
  }

  function addRecentConversion(entry) {
    var recentEntries = readJsonStorage("unitConverterRecent", []);
    var deduped = recentEntries.filter(function (item) {
      return item.signature !== entry.signature;
    });
    deduped.unshift(entry);
    writeJsonStorage("unitConverterRecent", deduped.slice(0, 50));
  }

  function queueRecentSave(inputNumber, resultNumber, fromUnit, toUnit) {
    if (saveTimer) {
      clearTimeout(saveTimer);
    }

    saveTimer = setTimeout(function () {
      var signature = [
        converter.slug,
        fromUnit.value,
        toUnit.value,
        inputNumber.toPrecision(12),
        resultNumber.toPrecision(12)
      ].join("|");

      if (signature === lastSignature) {
        return;
      }

      lastSignature = signature;
      addRecentConversion({
        category: converter.slug,
        from: fromUnit.symbol,
        to: toUnit.symbol,
        input: inputNumber,
        output: resultNumber,
        timestamp: new Date().toISOString(),
        signature: signature
      });
    }, 450);
  }

  function buildFormula(inputNumber, resultNumber, fromUnit, toUnit) {
    var baseValue = toBase(inputNumber, fromUnit);
    if (typeof fromUnit.factor === "number" && typeof toUnit.factor === "number") {
      return (
        formatNumber(inputNumber) + " " + fromUnit.symbol +
        " x " + fromUnit.factor +
        " / " + toUnit.factor +
        " = " + formatNumber(resultNumber) + " " + toUnit.symbol
      );
    }
    return (
      formatNumber(inputNumber) + " " + fromUnit.symbol +
      " -> base: " + formatNumber(baseValue) +
      " -> " + formatNumber(resultNumber) + " " + toUnit.symbol
    );
  }

  function renderConversionTable(inputNumber, fromUnit, toUnit) {
    conversionTable.innerHTML = "";
    if (!Number.isFinite(inputNumber)) {
      return;
    }

    var seed = inputNumber === 0 ? 1 : inputNumber;
    for (var i = 1; i <= 10; i += 1) {
      var sourceValue = seed * i;
      var converted = convert(sourceValue, fromUnit, toUnit);
      var row = document.createElement("tr");
      row.className = "border-b border-slate-100 dark:border-slate-800";
      row.innerHTML =
        '<td class="px-3 py-2 text-sm text-slate-700 dark:text-slate-300">' + formatNumber(sourceValue) + " " + fromUnit.symbol + "</td>" +
        '<td class="px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100">' + formatNumber(converted) + " " + toUnit.symbol + "</td>";
      conversionTable.appendChild(row);
    }
  }

  function renderAllUnits(inputNumber, fromUnit) {
    allUnitsList.innerHTML = "";
    if (!Number.isFinite(inputNumber)) {
      return;
    }

    converter.units.forEach(function (unit) {
      if (unit.value === fromUnit.value) {
        return;
      }
      var converted = convert(inputNumber, fromUnit, unit);
      var item = document.createElement("li");
      item.className = "converter-tile rounded-2xl p-3";
      item.innerHTML =
        '<p class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">' + unit.label + "</p>" +
        '<p class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">' + formatNumber(converted) + " " + unit.symbol + "</p>";
      allUnitsList.appendChild(item);
    });
  }

  function renderCommonPairs() {
    commonPairs.innerHTML = "";
    (converter.popularPairs || []).forEach(function (pair) {
      var fromUnit = converter.unitMap[pair.from];
      var toUnit = converter.unitMap[pair.to];
      if (!fromUnit || !toUnit) {
        return;
      }

      var button = document.createElement("button");
      button.type = "button";
      button.className = "rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200";
      button.textContent = fromUnit.symbol + " -> " + toUnit.symbol;
      button.addEventListener("click", function () {
        fromSelect.value = fromUnit.value;
        toSelect.value = toUnit.value;
        updateOutput();
      });
      commonPairs.appendChild(button);
    });
  }

  function renderRelatedConverters() {
    relatedGrid.innerHTML = "";
    catalog
      .filter(function (item) { return item.slug !== converter.slug; })
      .forEach(function (item) {
        var link = document.createElement("a");
        link.href = converterHref(item.slug);
        link.className = "converter-tile rounded-2xl px-3 py-3 text-sm font-medium transition hover:border-primary hover:text-primary";
        link.textContent = item.name + " Converter";
        relatedGrid.appendChild(link);
      });
  }

  function renderLearnSection() {
    learnHeading.textContent = "How " + converter.name + " Conversion Works";

    var unitExamples = converter.units.slice(0, 6).map(function (unit) {
      return unit.label;
    }).join(", ");

    learnBlock.innerHTML =
      '<p class="mb-4 leading-7 text-slate-700 dark:text-slate-300">' +
      converter.name + " units are commonly used across technical, commercial, and everyday workflows. " +
      "This converter supports " + converter.units.length + " units including " + unitExamples + ". " +
      "When teams exchange values in different standards, manual conversion can introduce avoidable errors. " +
      "Using an instant converter keeps calculations consistent and makes it easier to compare specifications, reports, and measurements quickly." +
      "</p>" +
      '<p class="mb-4 leading-7 text-slate-700 dark:text-slate-300">' +
      "The conversion logic on this page uses a base-unit method. Every source value is converted into a common reference unit first, then converted to the selected destination unit. " +
      "For units that are linear, this process uses fixed conversion factors. For non-linear systems such as temperature and fuel consumption, the converter applies explicit formulas. " +
      "Because the entire calculation is performed in your browser, output updates immediately as you type, with no server roundtrip and no delay." +
      "</p>" +
      '<p class="leading-7 text-slate-700 dark:text-slate-300">' +
      "This tool is optimized for repeated use with large input controls, a unit swap action, precision selection, scientific notation mode, a conversion table, and an all-units output list. " +
      "Common conversion shortcuts help you switch between popular unit pairs quickly. Recent and frequent usage is stored locally in your browser so you can continue where you left off. " +
      "If you need another category, use the related links below to open any other converter in the catalog." +
      "</p>";
  }

  function renderFaqSection() {
    faqList.innerHTML = "";
    var firstUnit = converter.units[0];
    var secondUnit = converter.units[1] || converter.units[0];
    var thirdUnit = converter.units[2] || converter.units[0];

    var faqs = [
      {
        question: "How do I convert " + firstUnit.symbol + " to " + secondUnit.symbol + "?",
        answer: "Enter a value, select " + firstUnit.label + " as the source unit, choose " + secondUnit.label + " as the target unit, and the result updates instantly."
      },
      {
        question: "Does this " + converter.name + " Converter support precision control?",
        answer: "Yes. Use the precision selector to choose the number of decimal places for output."
      },
      {
        question: "Can I convert " + converter.name.toLowerCase() + " values on mobile?",
        answer: "Yes. The layout and controls are mobile responsive and work directly in the browser."
      },
      {
        question: "Which units are included in this converter?",
        answer: "Included units cover " + converter.units.map(function (unit) { return unit.symbol; }).join(", ") + "."
      }
    ];

    faqs.forEach(function (faq) {
      var item = document.createElement("article");
      item.className = "converter-tile rounded-2xl p-4";
      item.innerHTML =
        '<h3 class="text-lg font-semibold">' + faq.question + "</h3>" +
        '<p class="mt-1 text-slate-700 dark:text-slate-300">' + faq.answer + "</p>";
      faqList.appendChild(item);
    });

    var faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(function (faq) {
        return {
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        };
      })
    };

    var webAppSchema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": converter.name + " Converter",
      "url": window.location.href,
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "description": converter.description,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    };

    var faqSchemaScript = document.getElementById("faq-schema");
    var appSchemaScript = document.getElementById("webapp-schema");
    faqSchemaScript.textContent = JSON.stringify(faqSchema);
    appSchemaScript.textContent = JSON.stringify(webAppSchema);
  }

  function updateOutput() {
    var rawValue = inputField.value.trim();
    var inputNumber = Number(rawValue);
    var fromUnit = converter.unitMap[fromSelect.value];
    var toUnit = converter.unitMap[toSelect.value];

    if (!rawValue || !Number.isFinite(inputNumber) || !fromUnit || !toUnit) {
      outputValue.textContent = "--";
      outputUnit.textContent = "";
      formulaLine.textContent = "Enter a valid number to start converting.";
      conversionTable.innerHTML = "";
      allUnitsList.innerHTML = "";
      return;
    }

    var resultNumber = convert(inputNumber, fromUnit, toUnit);
    if (!Number.isFinite(resultNumber)) {
      outputValue.textContent = "--";
      outputUnit.textContent = "";
      formulaLine.textContent = "Unable to convert this value.";
      conversionTable.innerHTML = "";
      allUnitsList.innerHTML = "";
      return;
    }

    outputValue.textContent = formatNumber(resultNumber);
    outputUnit.textContent = toUnit.symbol;
    formulaLine.textContent = buildFormula(inputNumber, resultNumber, fromUnit, toUnit);

    renderConversionTable(inputNumber, fromUnit, toUnit);
    renderAllUnits(inputNumber, fromUnit);
    queueRecentSave(inputNumber, resultNumber, fromUnit, toUnit);
  }

  function copyResult() {
    var valueText = outputValue.textContent;
    var unitText = outputUnit.textContent;
    if (!valueText || valueText === "--") {
      return;
    }
    var text = valueText + (unitText ? " " + unitText : "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        copyButton.textContent = "Copied";
        setTimeout(function () {
          copyButton.textContent = "Copy Result";
        }, 1200);
      }).catch(function () {});
    }
  }

  function hydratePageMeta() {
    document.title = converter.name + " Converter | Unit Converter";
    if (seoDescription) {
      seoDescription.setAttribute("content", "Convert " + converter.name.toLowerCase() + " units instantly with formulas, precision control, and conversion tables.");
    }
    if (canonicalLink) {
      canonicalLink.setAttribute("href", converterHref(converter.slug));
    }
    converterTitle.textContent = converter.name + " Converter";
    converterSubtitle.textContent = converter.description + " Includes formulas, precision controls, and quick conversion tables.";
  }

  function populateUnitDropdowns() {
    var optionsMarkup = converter.units
      .map(function (unit) {
        return '<option value="' + unit.value + '">' + unit.label + "</option>";
      })
      .join("");

    fromSelect.innerHTML = optionsMarkup;
    toSelect.innerHTML = optionsMarkup;
    fromSelect.value = converter.defaultFrom || converter.units[0].value;
    toSelect.value = converter.defaultTo || converter.units[1].value;
  }

  function resolveConverterFromQuery() {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get("type");
    if (slug && converterBySlug[slug]) {
      return converterBySlug[slug];
    }
    return catalog[0];
  }

  function init() {
    if (!catalog.length) {
      converterTitle.textContent = "No converter catalog loaded.";
      return;
    }

    converter = resolveConverterFromQuery();
    converter.unitMap = getUnitMap(converter.units);

    hydratePageMeta();
    populateUnitDropdowns();
    renderCommonPairs();
    renderRelatedConverters();
    renderLearnSection();
    renderFaqSection();
    syncFavoriteState();
    incrementFrequentlyUsed(converter.slug);

    updateThemeButtonLabel();
    updateOutput();
  }

  themeToggleButton.addEventListener("click", function () {
    setTheme(root.classList.contains("dark") ? "light" : "dark");
  });
  favoriteButton.addEventListener("click", toggleFavorite);
  swapButton.addEventListener("click", function () {
    var previousFrom = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = previousFrom;
    updateOutput();
  });
  inputField.addEventListener("input", updateOutput);
  fromSelect.addEventListener("change", updateOutput);
  toSelect.addEventListener("change", updateOutput);
  precisionSelect.addEventListener("change", updateOutput);
  notationSelect.addEventListener("change", updateOutput);
  copyButton.addEventListener("click", copyResult);

  init();
})();
