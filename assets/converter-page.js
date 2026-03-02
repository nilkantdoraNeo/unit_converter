(function () {
  "use strict";

  function readJsonStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      var parsed = JSON.parse(raw);
      return parsed || fallback;
    } catch (error) {
      console.error("Failed reading localStorage key:", key, error);
      return fallback;
    }
  }

  function writeJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed writing localStorage key:", key, error);
    }
  }

  function formatNumber(value, maxFractionDigits) {
    if (!Number.isFinite(value)) {
      return "";
    }
    var absolute = Math.abs(value);
    if (absolute > 0 && absolute < 0.000001) {
      return value.toExponential(6);
    }
    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits: typeof maxFractionDigits === "number" ? maxFractionDigits : 12
    }).format(value);
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }

  function initThemeToggle(buttonId) {
    var toggleButton = document.getElementById(buttonId || "theme-toggle");
    var root = document.documentElement;
    if (!toggleButton) {
      return;
    }

    function updateLabel() {
      toggleButton.textContent = root.classList.contains("dark") ? "Switch to Light" : "Switch to Dark";
    }

    function setTheme(theme) {
      applyTheme(theme);
      try {
        localStorage.setItem("unitConverterTheme", theme);
      } catch (error) {
        console.error("Failed saving theme:", error);
      }
      updateLabel();
    }

    toggleButton.addEventListener("click", function () {
      setTheme(root.classList.contains("dark") ? "light" : "dark");
    });

    updateLabel();
  }

  function incrementFrequentlyUsed(categorySlug) {
    var usageMap = readJsonStorage("unitConverterFrequentlyUsed", {});
    var current = Number(usageMap[categorySlug] || 0);
    usageMap[categorySlug] = current + 1;
    writeJsonStorage("unitConverterFrequentlyUsed", usageMap);
  }

  function pushRecentConversion(entry) {
    var recentEntries = readJsonStorage("unitConverterRecent", []);
    var deduped = recentEntries.filter(function (item) {
      return item.signature !== entry.signature;
    });
    deduped.unshift(entry);
    writeJsonStorage("unitConverterRecent", deduped.slice(0, 20));
  }

  function initConverterPage(config) {
    var inputField = document.getElementById("input-value");
    var fromSelect = document.getElementById("from-unit");
    var toSelect = document.getElementById("to-unit");
    var swapButton = document.getElementById("swap-units");
    var outputField = document.getElementById("output-value");
    var formulaLine = document.getElementById("formula-line");

    if (!inputField || !fromSelect || !toSelect || !swapButton || !outputField || !formulaLine) {
      console.error("Converter page is missing expected elements.");
      return;
    }

    initThemeToggle("theme-toggle");
    incrementFrequentlyUsed(config.categorySlug);

    var unitMap = {};
    config.units.forEach(function (unit) {
      unitMap[unit.value] = unit;
    });

    var optionsHtml = config.units
      .map(function (unit) {
        return '<option value="' + unit.value + '">' + unit.label + "</option>";
      })
      .join("");

    fromSelect.innerHTML = optionsHtml;
    toSelect.innerHTML = optionsHtml;
    fromSelect.value = config.defaultFrom || config.units[0].value;
    toSelect.value = config.defaultTo || config.units[1].value;

    var saveTimer = null;
    var lastSignature = "";

    function convertValue(inputNumber, fromUnit, toUnit) {
      if (typeof config.convert === "function") {
        return config.convert(inputNumber, fromUnit, toUnit, unitMap);
      }

      var baseValue;
      if (typeof fromUnit.toBase === "function") {
        baseValue = fromUnit.toBase(inputNumber);
      } else {
        baseValue = inputNumber * fromUnit.factor;
      }

      if (typeof toUnit.fromBase === "function") {
        return toUnit.fromBase(baseValue);
      }
      return baseValue / toUnit.factor;
    }

    function buildFormula(inputNumber, resultNumber, fromUnit, toUnit) {
      if (typeof config.getFormulaText === "function") {
        return config.getFormulaText(inputNumber, resultNumber, fromUnit, toUnit, unitMap, formatNumber);
      }
      if (typeof fromUnit.factor === "number" && typeof toUnit.factor === "number") {
        return (
          formatNumber(inputNumber) + " " + fromUnit.symbol +
          " x " + fromUnit.factor +
          " / " + toUnit.factor +
          " = " + formatNumber(resultNumber) + " " + toUnit.symbol
        );
      }
      return formatNumber(inputNumber) + " " + fromUnit.symbol + " = " + formatNumber(resultNumber) + " " + toUnit.symbol;
    }

    function queueRecentSave(inputNumber, resultNumber, fromUnit, toUnit) {
      if (saveTimer) {
        clearTimeout(saveTimer);
      }
      saveTimer = setTimeout(function () {
        var signature = [
          config.categorySlug,
          fromUnit.value,
          toUnit.value,
          inputNumber.toPrecision(12),
          resultNumber.toPrecision(12)
        ].join("|");

        if (signature === lastSignature) {
          return;
        }
        lastSignature = signature;

        pushRecentConversion({
          category: config.categorySlug,
          from: fromUnit.symbol,
          to: toUnit.symbol,
          input: inputNumber,
          output: resultNumber,
          timestamp: new Date().toISOString(),
          signature: signature
        });
      }, 450);
    }

    function updateOutput() {
      var rawValue = inputField.value.trim();
      var inputNumber = Number(rawValue);
      var fromUnit = unitMap[fromSelect.value];
      var toUnit = unitMap[toSelect.value];

      if (!rawValue || !Number.isFinite(inputNumber) || !fromUnit || !toUnit) {
        outputField.textContent = "--";
        formulaLine.textContent = "Enter a valid number to start converting.";
        return;
      }

      var resultNumber = convertValue(inputNumber, fromUnit, toUnit);
      if (!Number.isFinite(resultNumber)) {
        outputField.textContent = "--";
        formulaLine.textContent = "Unable to convert this value.";
        return;
      }

      outputField.textContent = formatNumber(resultNumber) + " " + toUnit.symbol;
      formulaLine.textContent = buildFormula(inputNumber, resultNumber, fromUnit, toUnit);
      queueRecentSave(inputNumber, resultNumber, fromUnit, toUnit);
    }

    function handleSwap() {
      var originalFrom = fromSelect.value;
      fromSelect.value = toSelect.value;
      toSelect.value = originalFrom;
      updateOutput();
    }

    inputField.addEventListener("input", updateOutput);
    fromSelect.addEventListener("change", updateOutput);
    toSelect.addEventListener("change", updateOutput);
    swapButton.addEventListener("click", handleSwap);

    updateOutput();
  }

  window.UnitConverter = {
    initConverterPage: initConverterPage,
    initThemeToggle: initThemeToggle,
    formatNumber: formatNumber,
    readJsonStorage: readJsonStorage,
    writeJsonStorage: writeJsonStorage
  };
})();
