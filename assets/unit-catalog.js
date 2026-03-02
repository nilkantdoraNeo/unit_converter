window.UNIT_CATALOG = [
  {
    slug: "length",
    name: "Length",
    description: "Convert distance and length units.",
    keywords: ["distance", "meter", "feet", "inch", "mile", "kilometer"],
    defaultFrom: "meter",
    defaultTo: "foot",
    units: [
      { value: "millimeter", label: "Millimeter (mm)", symbol: "mm", factor: 0.001 },
      { value: "centimeter", label: "Centimeter (cm)", symbol: "cm", factor: 0.01 },
      { value: "meter", label: "Meter (m)", symbol: "m", factor: 1 },
      { value: "kilometer", label: "Kilometer (km)", symbol: "km", factor: 1000 },
      { value: "inch", label: "Inch (in)", symbol: "in", factor: 0.0254 },
      { value: "foot", label: "Foot (ft)", symbol: "ft", factor: 0.3048 },
      { value: "yard", label: "Yard (yd)", symbol: "yd", factor: 0.9144 },
      { value: "mile", label: "Mile (mi)", symbol: "mi", factor: 1609.344 },
      { value: "nautical-mile", label: "Nautical Mile (nmi)", symbol: "nmi", factor: 1852 }
    ],
    popularPairs: [
      { from: "meter", to: "foot" },
      { from: "mile", to: "kilometer" },
      { from: "inch", to: "centimeter" },
      { from: "yard", to: "meter" }
    ]
  },
  {
    slug: "weight",
    name: "Weight",
    description: "Convert mass and weight units.",
    keywords: ["mass", "kilogram", "pound", "ounce", "gram", "ton"],
    defaultFrom: "kilogram",
    defaultTo: "pound",
    units: [
      { value: "milligram", label: "Milligram (mg)", symbol: "mg", factor: 0.000001 },
      { value: "gram", label: "Gram (g)", symbol: "g", factor: 0.001 },
      { value: "kilogram", label: "Kilogram (kg)", symbol: "kg", factor: 1 },
      { value: "metric-ton", label: "Metric Ton (t)", symbol: "t", factor: 1000 },
      { value: "ounce", label: "Ounce (oz)", symbol: "oz", factor: 0.028349523125 },
      { value: "pound", label: "Pound (lb)", symbol: "lb", factor: 0.45359237 },
      { value: "stone", label: "Stone (st)", symbol: "st", factor: 6.35029318 },
      { value: "short-ton", label: "US Short Ton (ton)", symbol: "ton", factor: 907.18474 }
    ],
    popularPairs: [
      { from: "kilogram", to: "pound" },
      { from: "pound", to: "kilogram" },
      { from: "gram", to: "ounce" },
      { from: "metric-ton", to: "short-ton" }
    ]
  },
  {
    slug: "temperature",
    name: "Temperature",
    description: "Convert Celsius, Fahrenheit, and Kelvin.",
    keywords: ["celsius", "fahrenheit", "kelvin", "weather", "heat"],
    defaultFrom: "celsius",
    defaultTo: "fahrenheit",
    units: [
      {
        value: "celsius",
        label: "Celsius (C)",
        symbol: "C",
        toBase: function (v) { return v; },
        fromBase: function (v) { return v; }
      },
      {
        value: "fahrenheit",
        label: "Fahrenheit (F)",
        symbol: "F",
        toBase: function (v) { return (v - 32) * 5 / 9; },
        fromBase: function (v) { return (v * 9 / 5) + 32; }
      },
      {
        value: "kelvin",
        label: "Kelvin (K)",
        symbol: "K",
        toBase: function (v) { return v - 273.15; },
        fromBase: function (v) { return v + 273.15; }
      }
    ],
    popularPairs: [
      { from: "celsius", to: "fahrenheit" },
      { from: "fahrenheit", to: "celsius" },
      { from: "celsius", to: "kelvin" },
      { from: "kelvin", to: "celsius" }
    ]
  },
  {
    slug: "area",
    name: "Area",
    description: "Convert area and surface units.",
    keywords: ["square", "acre", "hectare", "land", "surface"],
    defaultFrom: "square-meter",
    defaultTo: "square-foot",
    units: [
      { value: "square-millimeter", label: "Square Millimeter (mm2)", symbol: "mm2", factor: 0.000001 },
      { value: "square-centimeter", label: "Square Centimeter (cm2)", symbol: "cm2", factor: 0.0001 },
      { value: "square-meter", label: "Square Meter (m2)", symbol: "m2", factor: 1 },
      { value: "hectare", label: "Hectare (ha)", symbol: "ha", factor: 10000 },
      { value: "square-kilometer", label: "Square Kilometer (km2)", symbol: "km2", factor: 1000000 },
      { value: "square-inch", label: "Square Inch (in2)", symbol: "in2", factor: 0.00064516 },
      { value: "square-foot", label: "Square Foot (ft2)", symbol: "ft2", factor: 0.09290304 },
      { value: "square-yard", label: "Square Yard (yd2)", symbol: "yd2", factor: 0.83612736 },
      { value: "acre", label: "Acre", symbol: "acre", factor: 4046.8564224 },
      { value: "square-mile", label: "Square Mile (mi2)", symbol: "mi2", factor: 2589988.110336 }
    ],
    popularPairs: [
      { from: "square-meter", to: "square-foot" },
      { from: "hectare", to: "acre" },
      { from: "square-kilometer", to: "square-mile" },
      { from: "acre", to: "square-meter" }
    ]
  },
  {
    slug: "volume",
    name: "Volume",
    description: "Convert liquid and cubic units.",
    keywords: ["liter", "gallon", "cup", "milliliter", "cubic"],
    defaultFrom: "liter",
    defaultTo: "gallon-us",
    units: [
      { value: "milliliter", label: "Milliliter (mL)", symbol: "mL", factor: 0.001 },
      { value: "liter", label: "Liter (L)", symbol: "L", factor: 1 },
      { value: "cubic-centimeter", label: "Cubic Centimeter (cm3)", symbol: "cm3", factor: 0.001 },
      { value: "cubic-meter", label: "Cubic Meter (m3)", symbol: "m3", factor: 1000 },
      { value: "teaspoon-us", label: "Teaspoon (US)", symbol: "tsp", factor: 0.00492892159375 },
      { value: "tablespoon-us", label: "Tablespoon (US)", symbol: "tbsp", factor: 0.01478676478125 },
      { value: "fluid-ounce-us", label: "Fluid Ounce (US)", symbol: "fl oz", factor: 0.0295735295625 },
      { value: "cup-us", label: "Cup (US)", symbol: "cup", factor: 0.2365882365 },
      { value: "pint-us", label: "Pint (US)", symbol: "pt", factor: 0.473176473 },
      { value: "quart-us", label: "Quart (US)", symbol: "qt", factor: 0.946352946 },
      { value: "gallon-us", label: "Gallon (US)", symbol: "gal", factor: 3.785411784 }
    ],
    popularPairs: [
      { from: "liter", to: "gallon-us" },
      { from: "milliliter", to: "fluid-ounce-us" },
      { from: "cup-us", to: "milliliter" },
      { from: "cubic-meter", to: "liter" }
    ]
  },
  {
    slug: "speed",
    name: "Speed",
    description: "Convert speed and velocity units.",
    keywords: ["velocity", "kmh", "mph", "knot", "meter per second"],
    defaultFrom: "kilometer-per-hour",
    defaultTo: "mile-per-hour",
    units: [
      { value: "meter-per-second", label: "Meter per second (m/s)", symbol: "m/s", factor: 1 },
      { value: "kilometer-per-hour", label: "Kilometer per hour (km/h)", symbol: "km/h", factor: 0.2777777778 },
      { value: "mile-per-hour", label: "Mile per hour (mph)", symbol: "mph", factor: 0.44704 },
      { value: "foot-per-second", label: "Foot per second (ft/s)", symbol: "ft/s", factor: 0.3048 },
      { value: "knot", label: "Knot (kn)", symbol: "kn", factor: 0.5144444444 },
      { value: "centimeter-per-second", label: "Centimeter per second (cm/s)", symbol: "cm/s", factor: 0.01 }
    ],
    popularPairs: [
      { from: "kilometer-per-hour", to: "mile-per-hour" },
      { from: "mile-per-hour", to: "kilometer-per-hour" },
      { from: "knot", to: "mile-per-hour" },
      { from: "meter-per-second", to: "kilometer-per-hour" }
    ]
  },
  {
    slug: "time",
    name: "Time",
    description: "Convert time and duration units.",
    keywords: ["seconds", "minutes", "hours", "days", "weeks"],
    defaultFrom: "minute",
    defaultTo: "hour",
    units: [
      { value: "millisecond", label: "Millisecond (ms)", symbol: "ms", factor: 0.001 },
      { value: "second", label: "Second (s)", symbol: "s", factor: 1 },
      { value: "minute", label: "Minute (min)", symbol: "min", factor: 60 },
      { value: "hour", label: "Hour (h)", symbol: "h", factor: 3600 },
      { value: "day", label: "Day (d)", symbol: "day", factor: 86400 },
      { value: "week", label: "Week (wk)", symbol: "wk", factor: 604800 },
      { value: "month", label: "Month (30 days)", symbol: "mo", factor: 2592000 },
      { value: "year", label: "Year (365 days)", symbol: "yr", factor: 31536000 }
    ],
    popularPairs: [
      { from: "minute", to: "hour" },
      { from: "hour", to: "minute" },
      { from: "day", to: "hour" },
      { from: "year", to: "day" }
    ]
  },
  {
    slug: "digital-storage",
    name: "Digital Storage",
    description: "Convert bits, bytes, and storage units.",
    keywords: ["data", "byte", "bit", "kb", "mb", "gb", "tb"],
    defaultFrom: "megabyte",
    defaultTo: "mebibyte",
    units: [
      { value: "bit", label: "Bit (b)", symbol: "b", factor: 0.125 },
      { value: "byte", label: "Byte (B)", symbol: "B", factor: 1 },
      { value: "kilobyte", label: "Kilobyte (KB)", symbol: "KB", factor: 1000 },
      { value: "megabyte", label: "Megabyte (MB)", symbol: "MB", factor: 1000000 },
      { value: "gigabyte", label: "Gigabyte (GB)", symbol: "GB", factor: 1000000000 },
      { value: "terabyte", label: "Terabyte (TB)", symbol: "TB", factor: 1000000000000 },
      { value: "kibibyte", label: "Kibibyte (KiB)", symbol: "KiB", factor: 1024 },
      { value: "mebibyte", label: "Mebibyte (MiB)", symbol: "MiB", factor: 1048576 },
      { value: "gibibyte", label: "Gibibyte (GiB)", symbol: "GiB", factor: 1073741824 }
    ],
    popularPairs: [
      { from: "megabyte", to: "mebibyte" },
      { from: "gigabyte", to: "gibibyte" },
      { from: "byte", to: "bit" },
      { from: "terabyte", to: "gigabyte" }
    ]
  },
  {
    slug: "pressure",
    name: "Pressure",
    description: "Convert pressure and stress units.",
    keywords: ["pascal", "bar", "psi", "atm", "torr"],
    defaultFrom: "pascal",
    defaultTo: "psi",
    units: [
      { value: "pascal", label: "Pascal (Pa)", symbol: "Pa", factor: 1 },
      { value: "kilopascal", label: "Kilopascal (kPa)", symbol: "kPa", factor: 1000 },
      { value: "megapascal", label: "Megapascal (MPa)", symbol: "MPa", factor: 1000000 },
      { value: "bar", label: "Bar", symbol: "bar", factor: 100000 },
      { value: "psi", label: "Pound per square inch (psi)", symbol: "psi", factor: 6894.757293168 },
      { value: "atmosphere", label: "Standard Atmosphere (atm)", symbol: "atm", factor: 101325 },
      { value: "torr", label: "Torr", symbol: "torr", factor: 133.322368421 }
    ],
    popularPairs: [
      { from: "bar", to: "psi" },
      { from: "psi", to: "bar" },
      { from: "kilopascal", to: "psi" },
      { from: "atmosphere", to: "bar" }
    ]
  },
  {
    slug: "energy",
    name: "Energy",
    description: "Convert energy and heat units.",
    keywords: ["joule", "calorie", "kwh", "btu", "energy"],
    defaultFrom: "joule",
    defaultTo: "kilowatt-hour",
    units: [
      { value: "joule", label: "Joule (J)", symbol: "J", factor: 1 },
      { value: "kilojoule", label: "Kilojoule (kJ)", symbol: "kJ", factor: 1000 },
      { value: "calorie", label: "Calorie (cal)", symbol: "cal", factor: 4.184 },
      { value: "kilocalorie", label: "Kilocalorie (kcal)", symbol: "kcal", factor: 4184 },
      { value: "watt-hour", label: "Watt-hour (Wh)", symbol: "Wh", factor: 3600 },
      { value: "kilowatt-hour", label: "Kilowatt-hour (kWh)", symbol: "kWh", factor: 3600000 },
      { value: "btu", label: "BTU", symbol: "BTU", factor: 1055.05585262 },
      { value: "electron-volt", label: "Electron-volt (eV)", symbol: "eV", factor: 1.602176634e-19 }
    ],
    popularPairs: [
      { from: "kilowatt-hour", to: "joule" },
      { from: "kilocalorie", to: "joule" },
      { from: "btu", to: "kilojoule" },
      { from: "watt-hour", to: "joule" }
    ]
  },
  {
    slug: "power",
    name: "Power",
    description: "Convert power units.",
    keywords: ["watt", "kilowatt", "horsepower", "mw"],
    defaultFrom: "watt",
    defaultTo: "horsepower",
    units: [
      { value: "watt", label: "Watt (W)", symbol: "W", factor: 1 },
      { value: "kilowatt", label: "Kilowatt (kW)", symbol: "kW", factor: 1000 },
      { value: "megawatt", label: "Megawatt (MW)", symbol: "MW", factor: 1000000 },
      { value: "horsepower", label: "Horsepower (hp)", symbol: "hp", factor: 745.699871582 },
      { value: "btu-per-hour", label: "BTU per hour (BTU/h)", symbol: "BTU/h", factor: 0.29307107 }
    ],
    popularPairs: [
      { from: "kilowatt", to: "horsepower" },
      { from: "horsepower", to: "kilowatt" },
      { from: "megawatt", to: "kilowatt" },
      { from: "watt", to: "btu-per-hour" }
    ]
  },
  {
    slug: "angle",
    name: "Angle",
    description: "Convert angle and rotation units.",
    keywords: ["degree", "radian", "gradian", "arcsecond"],
    defaultFrom: "degree",
    defaultTo: "radian",
    units: [
      { value: "degree", label: "Degree (deg)", symbol: "deg", factor: 0.017453292519943295 },
      { value: "radian", label: "Radian (rad)", symbol: "rad", factor: 1 },
      { value: "gradian", label: "Gradian (gon)", symbol: "gon", factor: 0.015707963267948967 },
      { value: "arcminute", label: "Arcminute (')", symbol: "arcmin", factor: 0.0002908882086657216 },
      { value: "arcsecond", label: "Arcsecond (\")", symbol: "arcsec", factor: 0.00000484813681109536 }
    ],
    popularPairs: [
      { from: "degree", to: "radian" },
      { from: "radian", to: "degree" },
      { from: "degree", to: "arcminute" },
      { from: "gradian", to: "degree" }
    ]
  },
  {
    slug: "frequency",
    name: "Frequency",
    description: "Convert frequency and rotational units.",
    keywords: ["hz", "khz", "mhz", "rpm", "ghz"],
    defaultFrom: "hertz",
    defaultTo: "kilohertz",
    units: [
      { value: "hertz", label: "Hertz (Hz)", symbol: "Hz", factor: 1 },
      { value: "kilohertz", label: "Kilohertz (kHz)", symbol: "kHz", factor: 1000 },
      { value: "megahertz", label: "Megahertz (MHz)", symbol: "MHz", factor: 1000000 },
      { value: "gigahertz", label: "Gigahertz (GHz)", symbol: "GHz", factor: 1000000000 },
      { value: "rpm", label: "Revolutions per minute (rpm)", symbol: "rpm", factor: 0.016666666666666666 }
    ],
    popularPairs: [
      { from: "hertz", to: "rpm" },
      { from: "rpm", to: "hertz" },
      { from: "megahertz", to: "gigahertz" },
      { from: "kilohertz", to: "hertz" }
    ]
  },
  {
    slug: "force",
    name: "Force",
    description: "Convert force units.",
    keywords: ["newton", "lbf", "dyne", "kgf", "force"],
    defaultFrom: "newton",
    defaultTo: "pound-force",
    units: [
      { value: "newton", label: "Newton (N)", symbol: "N", factor: 1 },
      { value: "kilonewton", label: "Kilonewton (kN)", symbol: "kN", factor: 1000 },
      { value: "dyne", label: "Dyne (dyn)", symbol: "dyn", factor: 0.00001 },
      { value: "pound-force", label: "Pound-force (lbf)", symbol: "lbf", factor: 4.4482216152605 },
      { value: "kilogram-force", label: "Kilogram-force (kgf)", symbol: "kgf", factor: 9.80665 }
    ],
    popularPairs: [
      { from: "newton", to: "pound-force" },
      { from: "pound-force", to: "newton" },
      { from: "kilonewton", to: "newton" },
      { from: "kilogram-force", to: "newton" }
    ]
  },
  {
    slug: "data-transfer",
    name: "Data Transfer",
    description: "Convert network and data transfer rates.",
    keywords: ["bps", "mbps", "gbps", "bytes per second", "bandwidth"],
    defaultFrom: "megabit-per-second",
    defaultTo: "megabyte-per-second",
    units: [
      { value: "bit-per-second", label: "Bit per second (bps)", symbol: "bps", factor: 1 },
      { value: "kilobit-per-second", label: "Kilobit per second (kbps)", symbol: "kbps", factor: 1000 },
      { value: "megabit-per-second", label: "Megabit per second (Mbps)", symbol: "Mbps", factor: 1000000 },
      { value: "gigabit-per-second", label: "Gigabit per second (Gbps)", symbol: "Gbps", factor: 1000000000 },
      { value: "byte-per-second", label: "Byte per second (B/s)", symbol: "B/s", factor: 8 },
      { value: "kilobyte-per-second", label: "Kilobyte per second (KB/s)", symbol: "KB/s", factor: 8000 },
      { value: "megabyte-per-second", label: "Megabyte per second (MB/s)", symbol: "MB/s", factor: 8000000 },
      { value: "gigabyte-per-second", label: "Gigabyte per second (GB/s)", symbol: "GB/s", factor: 8000000000 }
    ],
    popularPairs: [
      { from: "megabit-per-second", to: "megabyte-per-second" },
      { from: "gigabit-per-second", to: "megabyte-per-second" },
      { from: "byte-per-second", to: "bit-per-second" },
      { from: "megabyte-per-second", to: "megabit-per-second" }
    ]
  },
  {
    slug: "fuel-economy",
    name: "Fuel Economy",
    description: "Convert fuel economy and consumption units.",
    keywords: ["mpg", "km per liter", "l/100km", "fuel"],
    defaultFrom: "kilometer-per-liter",
    defaultTo: "mile-per-gallon-us",
    units: [
      { value: "kilometer-per-liter", label: "Kilometer per liter (km/L)", symbol: "km/L", factor: 1 },
      { value: "mile-per-liter", label: "Mile per liter (mi/L)", symbol: "mi/L", factor: 1.609344 },
      { value: "mile-per-gallon-us", label: "Mile per gallon (US)", symbol: "mpg US", factor: 0.425143707430272 },
      { value: "mile-per-gallon-uk", label: "Mile per gallon (UK)", symbol: "mpg UK", factor: 0.354006189934648 },
      {
        value: "liter-per-100km",
        label: "Liter per 100 kilometer (L/100km)",
        symbol: "L/100km",
        toBase: function (v) { return v === 0 ? Infinity : 100 / v; },
        fromBase: function (v) { return v === 0 ? Infinity : 100 / v; }
      }
    ],
    popularPairs: [
      { from: "mile-per-gallon-us", to: "liter-per-100km" },
      { from: "liter-per-100km", to: "mile-per-gallon-us" },
      { from: "kilometer-per-liter", to: "mile-per-gallon-us" },
      { from: "mile-per-gallon-uk", to: "liter-per-100km" }
    ]
  }
];
