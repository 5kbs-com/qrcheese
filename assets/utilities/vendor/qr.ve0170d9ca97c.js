/* Existing qr engine from the supplied project; licenses below are retained. No window globals. */
(function(host,System){
const window=new Proxy(Object.create(null),{get(t,k){if(k in t)return t[k];const v=host[k];return typeof v==='function'&&!/^[A-Z]/.test(String(k))?v.bind(host):v;},set(t,k,v){t[k]=v;return true;}}),self=window,global=window,globalThis=window,module=undefined,exports=undefined,define=undefined;
window.window=window;window.self=window;window.Reflect=Object.create(host.Reflect);
(function (global) {
  "use strict";

  var PAD0 = 0xec;
  var PAD1 = 0x11;
  var MODE_NUMERIC = 0x1;
  var MODE_ALPHANUMERIC = 0x2;
  var MODE_BYTE = 0x4;
  var MAX_OUTPUT_SIZE = 4096;
  var ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
  var DEFAULTS = {
    data: "",
    version: "auto",
    errorCorrection: "H",
    maskPattern: "auto",
    size: 960,
    margin: 4,
    moduleJoin: false,
    dotJoin: false,
    moduleStyle: "rounded",
    moduleAltStyles: [],
    moduleShapeMode: "single",
    modulePalette: [],
    moduleColorMode: "paint",
    moduleConnectorMode: "none",
    moduleConnectorWidth: 0.12,
    moduleConnectorOpacity: 1,
    moduleConnectorBleed: 0.04,
    moduleConnectorShape: "rounded-bridge",
    moduleJoinMode: "soft",
    pixelPerfect: false,
    renderQuality: "smooth",
    snapSquareModules: false,
    strictSvg: false,
    // Library-level default favors scannability. App UIs may override this for
    // plain black/white QR flows; printSafe() is the conservative preset.
    scanSafeMode: true,
    scanSafeMaxLuma: 0.38,
    eyeFrameStyle: "rounded",
    eyeBallStyle: "circle",
    background: "#f8fafc",
    paints: {
      modules: {
        type: "linear",
        color: "#0f172a",
        color2: "#2563eb",
        angle: 38,
        stops: [
          { offset: 0, color: "#0f172a" },
          { offset: 1, color: "#2563eb" }
        ],
        centerX: 0.5,
        centerY: 0.5,
        focalX: 0.5,
        focalY: 0.5,
        radius: 0.75,
        innerRadius: 0
      },
      eyeFrame: {
        type: "solid",
        color: "#0f172a",
        color2: "#2563eb",
        angle: 0,
        stops: [
          { offset: 0, color: "#0f172a" },
          { offset: 1, color: "#2563eb" }
        ],
        centerX: 0.5,
        centerY: 0.5,
        focalX: 0.5,
        focalY: 0.5,
        radius: 0.75,
        innerRadius: 0
      },
      eyeBall: {
        type: "solid",
        color: "#16a34a",
        color2: "#22c55e",
        angle: 0,
        stops: [
          { offset: 0, color: "#16a34a" },
          { offset: 1, color: "#22c55e" }
        ],
        centerX: 0.5,
        centerY: 0.5,
        focalX: 0.5,
        focalY: 0.5,
        radius: 0.75,
        innerRadius: 0
      }
    },
    logo: {
      src: "",
      mode: "center",
      size: 0.22,
      hiddenSize: 0.92,
      padding: 0.04,
      background: "#ffffff",
      radius: 0.22,
      hiddenPointScale: 0.22,
      hiddenLightModules: true,
      hiddenLightColor: "#ffffff",
      hiddenProtectFunctionModules: true,
      hiddenMarkerStyle: "square",
      hiddenAutoColor: true,
      hiddenAutoFix: true,
      hiddenFixStrength: 0.68,
      hiddenKeepJoin: false,
      hiddenOpacity: 1,
      hiddenBackdrop: 0.62,
      hiddenEffect: "adaptive",
      underlaySize: 0.92,
      underlayPointScale: 0.22,
      underlayOpacity: 1,
      underlayBackdrop: 0.62,
      underlayAutoColor: true,
      underlayAutoFix: true,
      underlayFixStrength: 0.68,
      underlayKeepJoin: false,
      underlayProtectFunctionModules: true,
      watermarkOpacity: 0.28,
      watermarkSize: 0.75,
      watermarkPlacement: "center",
      watermarkBackdrop: 0.35,
      watermarkGrayscale: false,
      watermarkBlur: 0,
      watermarkContrast: 1,
      imageFillMode: "cover",
      imageFillSample: "center",
      imageFillMinContrast: 0.42,
      imageFillProtectFunctionModules: true,
      imageFillFallbackColor: "#0f172a",
      imageFillBoostContrast: true,
      imageFillSaturation: 1,
      resampleMode: "cover",
      resampleCell: "average",
      resampleContrast: 1,
      resampleProtectFunctionModules: true,
      resampleLightModules: false,
      resamplePixelated: true,
      resampleQuantizeColors: true,
      resampleBackgroundBlend: 0.82,
      imageFillMaxColors: 96,
      imageFillColorStep: 24,
      crossOrigin: ""
    }
  };
  var ERROR_LEVEL_BITS = { L: 1, M: 0, Q: 3, H: 2 };
  var MODULE_STYLES = ["rounded", "dots", "classy", "classy-rounded", "square", "extra-rounded", "diamond", "ring", "cross", "spark", "bars-horizontal", "bars-vertical", "kite", "node", "diamond-ring"];
  var MODULE_SHAPE_MODES = ["single", "checker", "random", "neighbors"];
  var MODULE_COLOR_MODES = ["paint", "checker", "random", "rings", "rows", "columns", "neighbors"];
  var MODULE_CONNECTOR_MODES = ["none", "orthogonal", "diagonal", "all"];
  var MODULE_CONNECTOR_SHAPES = ["line", "bridge", "rounded-bridge"];
  var MODULE_JOIN_MODES = ["none", "soft", "hard", "component"];
  var RENDER_QUALITIES = ["smooth", "crisp"];
  var LOGO_MODES = ["center", "underlay", "hidden", "watermark", "image-fill", "resample-image"];
  var IMAGE_PLACEMENTS = ["center", "cover", "contain", "stretch"];
  var IMAGE_SAMPLE_MODES = ["center", "average"];
  var EYE_FRAME_STYLES = ["square", "rounded", "extra-rounded", "circle", "diamond", "octagon", "leaf", "hexagon", "soft-diamond", "shield", "orbit"];
  var EYE_BALL_STYLES = ["square", "rounded", "circle", "diamond", "star", "heart", "hexagon", "drop", "cross", "flower"];
  var GF_EXP = new Array(512);
  var GF_LOG = new Array(256);
  var RS_BLOCK_TABLE = {
    1: {
      L: [1, 26, 19],
      M: [1, 26, 16],
      Q: [1, 26, 13],
      H: [1, 26, 9]
    },
    2: {
      L: [1, 44, 34],
      M: [1, 44, 28],
      Q: [1, 44, 22],
      H: [1, 44, 16]
    },
    3: {
      L: [1, 70, 55],
      M: [1, 70, 44],
      Q: [2, 35, 17],
      H: [2, 35, 13]
    },
    4: {
      L: [1, 100, 80],
      M: [2, 50, 32],
      Q: [2, 50, 24],
      H: [4, 25, 9]
    },
    5: {
      L: [1, 134, 108],
      M: [2, 67, 43],
      Q: [2, 33, 15, 2, 34, 16],
      H: [2, 33, 11, 2, 34, 12]
    },
    6: {
      L: [2, 86, 68],
      M: [4, 43, 27],
      Q: [4, 43, 19],
      H: [4, 43, 15]
    },
    7: {
      L: [2, 98, 78],
      M: [4, 49, 31],
      Q: [2, 32, 14, 4, 33, 15],
      H: [4, 39, 13, 1, 40, 14]
    },
    8: {
      L: [2, 121, 97],
      M: [2, 60, 38, 2, 61, 39],
      Q: [4, 40, 18, 2, 41, 19],
      H: [4, 40, 14, 2, 41, 15]
    },
    9: {
      L: [2, 146, 116],
      M: [3, 58, 36, 2, 59, 37],
      Q: [4, 36, 16, 4, 37, 17],
      H: [4, 36, 12, 4, 37, 13]
    },
    10: {
      L: [2, 86, 68, 2, 87, 69],
      M: [4, 69, 43, 1, 70, 44],
      Q: [6, 43, 19, 2, 44, 20],
      H: [6, 43, 15, 2, 44, 16]
    },
    11: {
      L: [4, 101, 81],
      M: [1, 80, 50, 4, 81, 51],
      Q: [4, 50, 22, 4, 51, 23],
      H: [3, 36, 12, 8, 37, 13]
    },
    12: {
      L: [2, 116, 92, 2, 117, 93],
      M: [6, 58, 36, 2, 59, 37],
      Q: [4, 46, 20, 6, 47, 21],
      H: [7, 42, 14, 4, 43, 15]
    },
    13: {
      L: [4, 133, 107],
      M: [8, 59, 37, 1, 60, 38],
      Q: [8, 44, 20, 4, 45, 21],
      H: [12, 33, 11, 4, 34, 12]
    },
    14: {
      L: [3, 145, 115, 1, 146, 116],
      M: [4, 64, 40, 5, 65, 41],
      Q: [11, 36, 16, 5, 37, 17],
      H: [11, 36, 12, 5, 37, 13]
    },
    15: {
      L: [5, 109, 87, 1, 110, 88],
      M: [5, 65, 41, 5, 66, 42],
      Q: [5, 54, 24, 7, 55, 25],
      H: [11, 36, 12, 7, 37, 13]
    },
    16: {
      L: [5, 122, 98, 1, 123, 99],
      M: [7, 73, 45, 3, 74, 46],
      Q: [15, 43, 19, 2, 44, 20],
      H: [3, 45, 15, 13, 46, 16]
    },
    17: {
      L: [1, 135, 107, 5, 136, 108],
      M: [10, 74, 46, 1, 75, 47],
      Q: [1, 50, 22, 15, 51, 23],
      H: [2, 42, 14, 17, 43, 15]
    },
    18: {
      L: [5, 150, 120, 1, 151, 121],
      M: [9, 69, 43, 4, 70, 44],
      Q: [17, 50, 22, 1, 51, 23],
      H: [2, 42, 14, 19, 43, 15]
    },
    19: {
      L: [3, 141, 113, 4, 142, 114],
      M: [3, 70, 44, 11, 71, 45],
      Q: [17, 47, 21, 4, 48, 22],
      H: [9, 39, 13, 16, 40, 14]
    },
    20: {
      L: [3, 135, 107, 5, 136, 108],
      M: [3, 67, 41, 13, 68, 42],
      Q: [15, 54, 24, 5, 55, 25],
      H: [15, 43, 15, 10, 44, 16]
    },
    21: {
      L: [4, 144, 116, 4, 145, 117],
      M: [17, 68, 42],
      Q: [17, 50, 22, 6, 51, 23],
      H: [19, 46, 16, 6, 47, 17]
    },
    22: {
      L: [2, 139, 111, 7, 140, 112],
      M: [17, 74, 46],
      Q: [7, 54, 24, 16, 55, 25],
      H: [34, 37, 13]
    },
    23: {
      L: [4, 151, 121, 5, 152, 122],
      M: [4, 75, 47, 14, 76, 48],
      Q: [11, 54, 24, 14, 55, 25],
      H: [16, 45, 15, 14, 46, 16]
    },
    24: {
      L: [6, 147, 117, 4, 148, 118],
      M: [6, 73, 45, 14, 74, 46],
      Q: [11, 54, 24, 16, 55, 25],
      H: [30, 46, 16, 2, 47, 17]
    },
    25: {
      L: [8, 132, 106, 4, 133, 107],
      M: [8, 75, 47, 13, 76, 48],
      Q: [7, 54, 24, 22, 55, 25],
      H: [22, 45, 15, 13, 46, 16]
    },
    26: {
      L: [10, 142, 114, 2, 143, 115],
      M: [19, 74, 46, 4, 75, 47],
      Q: [28, 50, 22, 6, 51, 23],
      H: [33, 46, 16, 4, 47, 17]
    },
    27: {
      L: [8, 152, 122, 4, 153, 123],
      M: [22, 73, 45, 3, 74, 46],
      Q: [8, 53, 23, 26, 54, 24],
      H: [12, 45, 15, 28, 46, 16]
    },
    28: {
      L: [3, 147, 117, 10, 148, 118],
      M: [3, 73, 45, 23, 74, 46],
      Q: [4, 54, 24, 31, 55, 25],
      H: [11, 45, 15, 31, 46, 16]
    },
    29: {
      L: [7, 146, 116, 7, 147, 117],
      M: [21, 73, 45, 7, 74, 46],
      Q: [1, 53, 23, 37, 54, 24],
      H: [19, 45, 15, 26, 46, 16]
    },
    30: {
      L: [5, 145, 115, 10, 146, 116],
      M: [19, 75, 47, 10, 76, 48],
      Q: [15, 54, 24, 25, 55, 25],
      H: [23, 45, 15, 25, 46, 16]
    },
    31: {
      L: [13, 145, 115, 3, 146, 116],
      M: [2, 74, 46, 29, 75, 47],
      Q: [42, 54, 24, 1, 55, 25],
      H: [23, 45, 15, 28, 46, 16]
    },
    32: {
      L: [17, 145, 115],
      M: [10, 74, 46, 23, 75, 47],
      Q: [10, 54, 24, 35, 55, 25],
      H: [19, 45, 15, 35, 46, 16]
    },
    33: {
      L: [17, 145, 115, 1, 146, 116],
      M: [14, 74, 46, 21, 75, 47],
      Q: [29, 54, 24, 19, 55, 25],
      H: [11, 45, 15, 46, 46, 16]
    },
    34: {
      L: [13, 145, 115, 6, 146, 116],
      M: [14, 74, 46, 23, 75, 47],
      Q: [44, 54, 24, 7, 55, 25],
      H: [59, 46, 16, 1, 47, 17]
    },
    35: {
      L: [12, 151, 121, 7, 152, 122],
      M: [12, 75, 47, 26, 76, 48],
      Q: [39, 54, 24, 14, 55, 25],
      H: [22, 45, 15, 41, 46, 16]
    },
    36: {
      L: [6, 151, 121, 14, 152, 122],
      M: [6, 75, 47, 34, 76, 48],
      Q: [46, 54, 24, 10, 55, 25],
      H: [2, 45, 15, 64, 46, 16]
    },
    37: {
      L: [17, 152, 122, 4, 153, 123],
      M: [29, 74, 46, 14, 75, 47],
      Q: [49, 54, 24, 10, 55, 25],
      H: [24, 45, 15, 46, 46, 16]
    },
    38: {
      L: [4, 152, 122, 18, 153, 123],
      M: [13, 74, 46, 32, 75, 47],
      Q: [48, 54, 24, 14, 55, 25],
      H: [42, 45, 15, 32, 46, 16]
    },
    39: {
      L: [20, 147, 117, 4, 148, 118],
      M: [40, 75, 47, 7, 76, 48],
      Q: [43, 54, 24, 22, 55, 25],
      H: [10, 45, 15, 67, 46, 16]
    },
    40: {
      L: [19, 148, 118, 6, 149, 119],
      M: [18, 75, 47, 31, 76, 48],
      Q: [34, 54, 24, 34, 55, 25],
      H: [20, 45, 15, 61, 46, 16]
    }
  };

  function initGaloisFields() {
    var x = 1;
    var i;
    for (i = 0; i < 255; i += 1) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) {
        x ^= 0x11d;
      }
    }
    for (i = 255; i < 512; i += 1) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  }

  function isObject(value) {
    return value && typeof value === "object" && !Array.isArray(value);
  }

  function deepMerge(target, source) {
    var result = {};
    var key;
    for (key in target) {
      if (Object.prototype.hasOwnProperty.call(target, key)) {
        if (isObject(target[key])) {
          result[key] = deepMerge(target[key], {});
        } else {
          result[key] = target[key];
        }
      }
    }
    for (key in source || {}) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        if (isObject(source[key]) && isObject(result[key])) {
          result[key] = deepMerge(result[key], source[key]);
        } else {
          result[key] = source[key];
        }
      }
    }
    return result;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function toFiniteNumber(value, fallback) {
    var numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : fallback;
  }

  function createMatrix(size, fillValue) {
    var matrix = new Array(size);
    var row;
    var col;
    for (row = 0; row < size; row += 1) {
      matrix[row] = new Array(size);
      for (col = 0; col < size; col += 1) {
        matrix[row][col] = fillValue;
      }
    }
    return matrix;
  }

  function toHexColor(value, fallback) {
    if (typeof value !== "string") {
      return fallback;
    }
    var trimmed = value.trim();
    return trimmed || fallback;
  }

  function clampChannel(value) {
    return clamp(Math.round(value), 0, 255);
  }

  function parseColorString(value, fallback) {
    var input = String(value || "").trim();
    var hex;
    var match;
    if (/^#([0-9a-f]{3,8})$/i.test(input)) {
      hex = input.slice(1);
      if (hex.length === 3 || hex.length === 4) {
        return {
          r: parseInt(hex.charAt(0) + hex.charAt(0), 16),
          g: parseInt(hex.charAt(1) + hex.charAt(1), 16),
          b: parseInt(hex.charAt(2) + hex.charAt(2), 16),
          a: hex.length === 4 ? parseInt(hex.charAt(3) + hex.charAt(3), 16) / 255 : 1
        };
      }
      if (hex.length === 6 || hex.length === 8) {
        return {
          r: parseInt(hex.slice(0, 2), 16),
          g: parseInt(hex.slice(2, 4), 16),
          b: parseInt(hex.slice(4, 6), 16),
          a: hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1
        };
      }
    }
    match = input.match(/^rgba?\(([^)]+)\)$/i);
    if (match) {
      var parts = match[1].split(",").map(function (item) {
        return item.trim();
      });
      if (parts.length >= 3) {
        return {
          r: clampChannel(Number(parts[0])),
          g: clampChannel(Number(parts[1])),
          b: clampChannel(Number(parts[2])),
          a: parts.length > 3 ? clamp(Number(parts[3]), 0, 1) : 1
        };
      }
    }
    return fallback || { r: 15, g: 23, b: 42, a: 1 };
  }

  function colorToCss(color) {
    if (color.a != null && color.a < 1) {
      return "rgba(" + clampChannel(color.r) + "," + clampChannel(color.g) + "," + clampChannel(color.b) + "," + clamp(color.a, 0, 1) + ")";
    }
    return "rgb(" + clampChannel(color.r) + "," + clampChannel(color.g) + "," + clampChannel(color.b) + ")";
  }

  function normalizeContrastColor(value, maxLuma) {
    return colorToCss(scaleColorToMaxLuma(parseColorString(value, { r: 0, g: 0, b: 0, a: 1 }), maxLuma));
  }

  function normalizeBackgroundContrast(value, minLuma) {
    return colorToCss(scaleColorToMinLuma(parseColorString(value, { r: 255, g: 255, b: 255, a: 1 }), minLuma));
  }

  function mixColors(colorA, colorB, ratio) {
    return {
      r: colorA.r * (1 - ratio) + colorB.r * ratio,
      g: colorA.g * (1 - ratio) + colorB.g * ratio,
      b: colorA.b * (1 - ratio) + colorB.b * ratio,
      a: (colorA.a == null ? 1 : colorA.a) * (1 - ratio) + (colorB.a == null ? 1 : colorB.a) * ratio
    };
  }

  function colorLuma(color) {
    return (0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b) / 255;
  }

  function scaleColorToMaxLuma(color, maxLuma) {
    var luma = colorLuma(color);
    if (luma <= maxLuma) {
      return color;
    }
    var factor = maxLuma / (luma || 1);
    return {
      r: color.r * factor,
      g: color.g * factor,
      b: color.b * factor,
      a: color.a
    };
  }

  function invertColor(color) {
    return {
      r: 255 - color.r,
      g: 255 - color.g,
      b: 255 - color.b,
      a: color.a
    };
  }

  function applyScanSafePaint(paint, maxLuma) {
    var next = deepMerge(paint, {});
    next.color = normalizeContrastColor(next.color, maxLuma);
    next.color2 = normalizeContrastColor(next.color2, maxLuma);
    next.stops = next.stops.map(function (stop) {
      return {
        offset: stop.offset,
        color: normalizeContrastColor(stop.color, maxLuma)
      };
    });
    return next;
  }

  function interpolateColors(colorA, colorB, ratio) {
    return {
      r: colorA.r + (colorB.r - colorA.r) * ratio,
      g: colorA.g + (colorB.g - colorA.g) * ratio,
      b: colorA.b + (colorB.b - colorA.b) * ratio,
      a: (colorA.a == null ? 1 : colorA.a) + ((colorB.a == null ? 1 : colorB.a) - (colorA.a == null ? 1 : colorA.a)) * ratio
    };
  }

  function normalizePaintStops(stops, fallback) {
    var source = Array.isArray(stops) ? stops.slice() : [];
    var normalized = [];
    if (!source.length) {
      source = fallback;
    }
    source.forEach(function (stop, index) {
      var normalizedStop;
      if (typeof stop === "string") {
        normalizedStop = {
          offset: source.length === 1 ? 0 : index / (source.length - 1),
          color: toHexColor(stop, "#000000")
        };
      } else if (isObject(stop)) {
        normalizedStop = {
          offset: clamp(Number(stop.offset), 0, 1),
          color: toHexColor(stop.color, "#000000")
        };
      }
      if (normalizedStop) {
        normalized.push(normalizedStop);
      }
    });
    if (!normalized.length) {
      normalized = [
        { offset: 0, color: "#000000" },
        { offset: 1, color: "#000000" }
      ];
    }
    if (normalized.length === 1) {
      normalized.push({
        offset: 1,
        color: normalized[0].color
      });
    }
    normalized.sort(function (a, b) {
      return a.offset - b.offset;
    });
    normalized[0].offset = 0;
    normalized[normalized.length - 1].offset = 1;
    return normalized;
  }

  function normalizePaint(paint, fallback) {
    var merged = deepMerge(fallback, paint || {});
    if (merged.type === "gradient") {
      merged.type = "linear";
    }
    if (["solid", "linear", "radial"].indexOf(merged.type) === -1) {
      merged.type = fallback.type;
    }
    merged.color = toHexColor(merged.color, fallback.color);
    merged.color2 = toHexColor(merged.color2, fallback.color2);
    merged.angle = toFiniteNumber(merged.angle, fallback.angle);
    merged.centerX = clamp(toFiniteNumber(merged.centerX, fallback.centerX), 0, 1);
    merged.centerY = clamp(toFiniteNumber(merged.centerY, fallback.centerY), 0, 1);
    merged.focalX = clamp(toFiniteNumber(merged.focalX, fallback.focalX), 0, 1);
    merged.focalY = clamp(toFiniteNumber(merged.focalY, fallback.focalY), 0, 1);
    merged.radius = clamp(toFiniteNumber(merged.radius, fallback.radius), 0.05, 1.2);
    merged.innerRadius = clamp(toFiniteNumber(merged.innerRadius, fallback.innerRadius), 0, 1);
    merged.stops = normalizePaintStops(merged.stops, [
      { offset: 0, color: merged.color },
      { offset: 1, color: merged.color2 }
    ]);
    if (merged.type === "solid") {
      merged.stops = [
        { offset: 0, color: merged.color },
        { offset: 1, color: merged.color }
      ];
    }
    return merged;
  }

  function normalizeOptions(options) {
    var merged = deepMerge(DEFAULTS, options || {});
    var altStyles;
    var palette;
    var sourceLogo = isObject(options && options.logo) ? options.logo : {};
    var sourceHasJoinMode = Object.prototype.hasOwnProperty.call(options || {}, "moduleJoinMode");
    merged.data = String(merged.data == null ? "" : merged.data);
    merged.size = Math.max(128, Number(merged.size) || DEFAULTS.size);
    if (merged.size > MAX_OUTPUT_SIZE) {
      throw new Error("QRCheese output size exceeds the maximum supported size of " + MAX_OUTPUT_SIZE + "px.");
    }
    merged.margin = clamp(Math.round(Number(merged.margin) || DEFAULTS.margin), 0, 12);
    merged.moduleJoin = Boolean(merged.moduleJoin || merged.dotJoin);
    merged.moduleJoinMode = MODULE_JOIN_MODES.indexOf(merged.moduleJoinMode) >= 0 ? merged.moduleJoinMode : DEFAULTS.moduleJoinMode;
    if (sourceHasJoinMode && (merged.moduleJoinMode === "hard" || merged.moduleJoinMode === "component")) {
      merged.moduleJoin = true;
    }
    if (merged.moduleJoinMode === "none") {
      merged.moduleJoin = false;
    }
    merged.dotJoin = merged.moduleJoin;
    merged.pixelPerfect = Boolean(merged.pixelPerfect);
    merged.renderQuality = RENDER_QUALITIES.indexOf(merged.renderQuality) >= 0 ? merged.renderQuality : DEFAULTS.renderQuality;
    merged.snapSquareModules = Boolean(
      merged.snapSquareModules ||
        merged.renderQuality === "crisp" ||
        merged.pixelPerfect ||
        (merged.moduleStyle === "square" && !merged.moduleJoin)
    );
    merged.strictSvg = Boolean(merged.strictSvg);
    merged.version = merged.version === "auto" ? "auto" : clamp(Math.round(Number(merged.version) || 1), 1, 40);
    merged.errorCorrection = String(merged.errorCorrection || "H").toUpperCase();
    if (!ERROR_LEVEL_BITS.hasOwnProperty(merged.errorCorrection)) {
      merged.errorCorrection = "H";
    }
    merged.maskPattern = merged.maskPattern === "auto" ? "auto" : clamp(Math.round(Number(merged.maskPattern) || 0), 0, 7);
    merged.moduleStyle = MODULE_STYLES.indexOf(merged.moduleStyle) >= 0 ? merged.moduleStyle : DEFAULTS.moduleStyle;
    altStyles = Array.isArray(merged.moduleAltStyles) ? merged.moduleAltStyles : String(merged.moduleAltStyles || "").split(/[,\r\n]+/);
    merged.moduleAltStyles = altStyles
      .map(function (style) {
        return String(style || "").trim();
      })
      .filter(function (style, index, list) {
        return MODULE_STYLES.indexOf(style) >= 0 && style !== merged.moduleStyle && list.indexOf(style) === index;
      })
      .slice(0, 8);
    merged.moduleShapeMode = MODULE_SHAPE_MODES.indexOf(merged.moduleShapeMode) >= 0 ? merged.moduleShapeMode : DEFAULTS.moduleShapeMode;
    palette = Array.isArray(merged.modulePalette) ? merged.modulePalette : String(merged.modulePalette || "").split(/[,\r\n]+/);
    merged.modulePalette = palette
      .map(function (color) {
        return toHexColor(color, "");
      })
      .filter(function (color, index, list) {
        return Boolean(color) && list.indexOf(color) === index;
      })
      .slice(0, 12);
    merged.moduleColorMode = MODULE_COLOR_MODES.indexOf(merged.moduleColorMode) >= 0 ? merged.moduleColorMode : DEFAULTS.moduleColorMode;
    if (merged.modulePalette.length < 2 && merged.moduleColorMode !== "paint") {
      merged.moduleColorMode = "paint";
    }
    merged.moduleConnectorMode = MODULE_CONNECTOR_MODES.indexOf(merged.moduleConnectorMode) >= 0 ? merged.moduleConnectorMode : DEFAULTS.moduleConnectorMode;
    merged.moduleConnectorWidth = clamp(toFiniteNumber(merged.moduleConnectorWidth, DEFAULTS.moduleConnectorWidth), 0.04, 0.5);
    merged.moduleConnectorOpacity = clamp(toFiniteNumber(merged.moduleConnectorOpacity, DEFAULTS.moduleConnectorOpacity), 0.05, 1);
    merged.moduleConnectorBleed = clamp(toFiniteNumber(merged.moduleConnectorBleed, DEFAULTS.moduleConnectorBleed), 0, 0.25);
    merged.moduleConnectorShape = MODULE_CONNECTOR_SHAPES.indexOf(merged.moduleConnectorShape) >= 0 ? merged.moduleConnectorShape : DEFAULTS.moduleConnectorShape;
    merged.scanSafeMode = merged.scanSafeMode !== false;
    merged.scanSafeMaxLuma = clamp(toFiniteNumber(merged.scanSafeMaxLuma, DEFAULTS.scanSafeMaxLuma), 0.18, 0.5);
    merged.eyeFrameStyle = EYE_FRAME_STYLES.indexOf(merged.eyeFrameStyle) >= 0 ? merged.eyeFrameStyle : DEFAULTS.eyeFrameStyle;
    merged.eyeBallStyle = EYE_BALL_STYLES.indexOf(merged.eyeBallStyle) >= 0 ? merged.eyeBallStyle : DEFAULTS.eyeBallStyle;
    merged.background = toHexColor(merged.background, DEFAULTS.background);
    merged.paints = {
      modules: normalizePaint(merged.paints && merged.paints.modules, DEFAULTS.paints.modules),
      eyeFrame: normalizePaint(merged.paints && merged.paints.eyeFrame, DEFAULTS.paints.eyeFrame),
      eyeBall: normalizePaint(merged.paints && merged.paints.eyeBall, DEFAULTS.paints.eyeBall)
    };
    if (merged.scanSafeMode) {
      merged.background = normalizeBackgroundContrast(merged.background, 0.92);
      merged.paints.modules = applyScanSafePaint(merged.paints.modules, merged.scanSafeMaxLuma);
      merged.paints.eyeFrame = applyScanSafePaint(merged.paints.eyeFrame, merged.scanSafeMaxLuma);
      merged.paints.eyeBall = applyScanSafePaint(merged.paints.eyeBall, merged.scanSafeMaxLuma);
      merged.modulePalette = merged.modulePalette.map(function (color) {
        return normalizeContrastColor(color, merged.scanSafeMaxLuma);
      });
    }
    merged.logo = deepMerge(DEFAULTS.logo, merged.logo || {});
    merged.logo.src = typeof merged.logo.src === "string" ? merged.logo.src : "";
    merged.logo.crossOrigin = ["", "anonymous", "use-credentials"].indexOf(merged.logo.crossOrigin) >= 0 ? merged.logo.crossOrigin : DEFAULTS.logo.crossOrigin;
    merged.logo.requestedMode = LOGO_MODES.indexOf(merged.logo.mode) >= 0 ? merged.logo.mode : DEFAULTS.logo.mode;
    merged.logo.mode = merged.logo.requestedMode === "hidden" ? "underlay" : merged.logo.requestedMode;
    merged.logo.size = clamp(Number(merged.logo.size) || DEFAULTS.logo.size, 0.1, 0.3);
    merged.logo.padding = clamp(Number(merged.logo.padding) || DEFAULTS.logo.padding, 0, 0.12);
    merged.logo.radius = clamp(Number(merged.logo.radius) || DEFAULTS.logo.radius, 0, 0.5);
    merged.logo.background = toHexColor(merged.logo.background, DEFAULTS.logo.background);
    merged.logo.underlaySize = clamp(
      toFiniteNumber(
        Object.prototype.hasOwnProperty.call(sourceLogo, "underlaySize")
          ? merged.logo.underlaySize
          : merged.logo.hiddenSize,
        DEFAULTS.logo.underlaySize
      ),
      0.2,
      1
    );
    merged.logo.hiddenSize = merged.logo.underlaySize;
    merged.logo.underlayPointScale = clamp(
      toFiniteNumber(
        merged.logo.underlayPointScale != null
          && Object.prototype.hasOwnProperty.call(sourceLogo, "underlayPointScale")
          ? merged.logo.underlayPointScale
          : merged.logo.hiddenPointScale != null
            ? merged.logo.hiddenPointScale
            : merged.logo.hiddenModuleScale,
        DEFAULTS.logo.underlayPointScale
      ),
      0.05,
      1
    );
    merged.logo.hiddenPointScale = merged.logo.underlayPointScale;
    merged.logo.hiddenLightModules = merged.logo.hiddenLightModules !== false;
    merged.logo.hiddenLightColor = toHexColor(merged.logo.hiddenLightColor, merged.background);
    if (Object.prototype.hasOwnProperty.call(sourceLogo, "underlayProtectFunctionModules")) {
      merged.logo.hiddenProtectFunctionModules = merged.logo.underlayProtectFunctionModules !== false;
    }
    merged.logo.hiddenProtectFunctionModules = merged.logo.hiddenProtectFunctionModules !== false;
    merged.logo.underlayProtectFunctionModules = merged.logo.hiddenProtectFunctionModules;
    merged.logo.hiddenMarkerStyle =
      merged.logo.hiddenMarkerStyle === "match" || MODULE_STYLES.indexOf(merged.logo.hiddenMarkerStyle) >= 0
        ? merged.logo.hiddenMarkerStyle
        : DEFAULTS.logo.hiddenMarkerStyle;
    if (Object.prototype.hasOwnProperty.call(sourceLogo, "underlayAutoColor")) {
      merged.logo.hiddenAutoColor = merged.logo.underlayAutoColor !== false;
    }
    merged.logo.hiddenAutoColor = merged.logo.hiddenAutoColor !== false;
    merged.logo.underlayAutoColor = merged.logo.hiddenAutoColor;
    if (Object.prototype.hasOwnProperty.call(sourceLogo, "underlayAutoFix")) {
      merged.logo.hiddenAutoFix = merged.logo.underlayAutoFix !== false;
    }
    merged.logo.hiddenAutoFix = merged.logo.hiddenAutoFix !== false;
    merged.logo.underlayAutoFix = merged.logo.hiddenAutoFix;
    merged.logo.hiddenFixStrength = clamp(toFiniteNumber(Object.prototype.hasOwnProperty.call(sourceLogo, "underlayFixStrength") ? merged.logo.underlayFixStrength : merged.logo.hiddenFixStrength, DEFAULTS.logo.hiddenFixStrength), 0, 1);
    merged.logo.underlayFixStrength = merged.logo.hiddenFixStrength;
    merged.logo.hiddenKeepJoin = Boolean(Object.prototype.hasOwnProperty.call(sourceLogo, "underlayKeepJoin") ? merged.logo.underlayKeepJoin : merged.logo.hiddenKeepJoin);
    merged.logo.underlayKeepJoin = merged.logo.hiddenKeepJoin;
    merged.logo.underlayOpacity = clamp(toFiniteNumber(Object.prototype.hasOwnProperty.call(sourceLogo, "underlayOpacity") ? merged.logo.underlayOpacity : merged.logo.hiddenOpacity, DEFAULTS.logo.underlayOpacity), 0, 1);
    merged.logo.hiddenOpacity = merged.logo.underlayOpacity;
    merged.logo.underlayBackdrop = clamp(toFiniteNumber(Object.prototype.hasOwnProperty.call(sourceLogo, "underlayBackdrop") ? merged.logo.underlayBackdrop : merged.logo.hiddenBackdrop, DEFAULTS.logo.underlayBackdrop), 0, 0.95);
    merged.logo.hiddenBackdrop = merged.logo.underlayBackdrop;
    merged.logo.hiddenEffect = merged.logo.hiddenEffect === "invert" ? "invert" : "adaptive";
    merged.logo.watermarkOpacity = clamp(toFiniteNumber(merged.logo.watermarkOpacity, DEFAULTS.logo.watermarkOpacity), 0, 1);
    merged.logo.watermarkSize = clamp(toFiniteNumber(merged.logo.watermarkSize, DEFAULTS.logo.watermarkSize), 0.05, 1.25);
    merged.logo.watermarkPlacement = IMAGE_PLACEMENTS.indexOf(merged.logo.watermarkPlacement) >= 0 ? merged.logo.watermarkPlacement : DEFAULTS.logo.watermarkPlacement;
    merged.logo.watermarkBackdrop = clamp(toFiniteNumber(merged.logo.watermarkBackdrop, DEFAULTS.logo.watermarkBackdrop), 0, 0.95);
    merged.logo.watermarkGrayscale = Boolean(merged.logo.watermarkGrayscale);
    merged.logo.watermarkBlur = clamp(toFiniteNumber(merged.logo.watermarkBlur, DEFAULTS.logo.watermarkBlur), 0, 24);
    merged.logo.watermarkContrast = clamp(toFiniteNumber(merged.logo.watermarkContrast, DEFAULTS.logo.watermarkContrast), 0.2, 2.5);
    merged.logo.imageFillMode = IMAGE_PLACEMENTS.indexOf(merged.logo.imageFillMode) >= 0 ? merged.logo.imageFillMode : DEFAULTS.logo.imageFillMode;
    merged.logo.imageFillSample = IMAGE_SAMPLE_MODES.indexOf(merged.logo.imageFillSample) >= 0 ? merged.logo.imageFillSample : DEFAULTS.logo.imageFillSample;
    merged.logo.imageFillMinContrast = clamp(toFiniteNumber(merged.logo.imageFillMinContrast, DEFAULTS.logo.imageFillMinContrast), 0.08, 0.8);
    merged.logo.imageFillProtectFunctionModules = merged.logo.imageFillProtectFunctionModules !== false;
    merged.logo.imageFillFallbackColor = toHexColor(merged.logo.imageFillFallbackColor, DEFAULTS.logo.imageFillFallbackColor);
    merged.logo.imageFillBoostContrast = merged.logo.imageFillBoostContrast !== false;
    merged.logo.imageFillSaturation = clamp(toFiniteNumber(merged.logo.imageFillSaturation, DEFAULTS.logo.imageFillSaturation), 0, 2.5);
    merged.logo.resampleMode = IMAGE_PLACEMENTS.indexOf(merged.logo.resampleMode) >= 0 ? merged.logo.resampleMode : DEFAULTS.logo.resampleMode;
    merged.logo.resampleCell = IMAGE_SAMPLE_MODES.indexOf(merged.logo.resampleCell) >= 0 ? merged.logo.resampleCell : DEFAULTS.logo.resampleCell;
    merged.logo.resampleContrast = clamp(toFiniteNumber(merged.logo.resampleContrast, DEFAULTS.logo.resampleContrast), 0.2, 2.5);
    merged.logo.resampleProtectFunctionModules = merged.logo.resampleProtectFunctionModules !== false;
    merged.logo.resampleLightModules = Boolean(merged.logo.resampleLightModules);
    merged.logo.resamplePixelated = merged.logo.resamplePixelated !== false;
    merged.logo.resampleQuantizeColors = merged.logo.resampleQuantizeColors !== false;
    merged.logo.resampleBackgroundBlend = clamp(toFiniteNumber(merged.logo.resampleBackgroundBlend, DEFAULTS.logo.resampleBackgroundBlend), 0, 1);
    merged.logo.imageFillMaxColors = clamp(Math.round(toFiniteNumber(merged.logo.imageFillMaxColors, DEFAULTS.logo.imageFillMaxColors)), 8, 512);
    merged.logo.imageFillColorStep = clamp(Math.round(toFiniteNumber(merged.logo.imageFillColorStep, DEFAULTS.logo.imageFillColorStep)), 1, 64);
    return merged;
  }

  function BitBuffer() {
    this.buffer = [];
    this.length = 0;
  }

  BitBuffer.prototype.put = function put(num, length) {
    var i;
    for (i = 0; i < length; i += 1) {
      this.putBit(((num >>> (length - i - 1)) & 1) === 1);
    }
  };

  BitBuffer.prototype.putBit = function putBit(bit) {
    var bufIndex = Math.floor(this.length / 8);
    if (this.buffer.length <= bufIndex) {
      this.buffer.push(0);
    }
    if (bit) {
      this.buffer[bufIndex] |= 0x80 >>> this.length % 8;
    }
    this.length += 1;
  };

  function utf8Bytes(text) {
    if (typeof TextEncoder !== "undefined") {
      return Array.prototype.slice.call(new TextEncoder().encode(text));
    }
    var utf8 = unescape(encodeURIComponent(text));
    var bytes = [];
    var i;
    for (i = 0; i < utf8.length; i += 1) {
      bytes.push(utf8.charCodeAt(i));
    }
    return bytes;
  }

  function glog(n) {
    if (n < 1) {
      throw new Error("glog(" + n + ")");
    }
    return GF_LOG[n];
  }

  function gexp(n) {
    while (n < 0) {
      n += 255;
    }
    while (n >= 256) {
      n -= 255;
    }
    return GF_EXP[n];
  }

  function QRPolynomial(num, shift) {
    var offset = 0;
    while (offset < num.length && num[offset] === 0) {
      offset += 1;
    }
    this.num = new Array(num.length - offset + shift);
    var i;
    for (i = 0; i < num.length - offset; i += 1) {
      this.num[i] = num[i + offset];
    }
  }

  QRPolynomial.prototype.get = function get(index) {
    return this.num[index];
  };

  QRPolynomial.prototype.getLength = function getLength() {
    return this.num.length;
  };

  QRPolynomial.prototype.multiply = function multiply(other) {
    var num = new Array(this.getLength() + other.getLength() - 1);
    var i;
    var j;
    for (i = 0; i < num.length; i += 1) {
      num[i] = 0;
    }
    for (i = 0; i < this.getLength(); i += 1) {
      for (j = 0; j < other.getLength(); j += 1) {
        num[i + j] ^= gexp(glog(this.get(i)) + glog(other.get(j)));
      }
    }
    return new QRPolynomial(num, 0);
  };

  QRPolynomial.prototype.mod = function mod(other) {
    var num = this.num.slice();
    var i;
    var ratio;
    var offset = 0;
    while (offset < num.length && num[offset] === 0) {
      offset += 1;
    }
    while (num.length - offset >= other.getLength()) {
      ratio = glog(num[offset]) - glog(other.get(0));
      for (i = 0; i < other.getLength(); i += 1) {
        num[offset + i] ^= gexp(glog(other.get(i)) + ratio);
      }
      while (offset < num.length && num[offset] === 0) {
        offset += 1;
      }
    }
    return new QRPolynomial(num.slice(offset), 0);
  };

  function getErrorCorrectPolynomial(errorCorrectLength) {
    var a = new QRPolynomial([1], 0);
    var i;
    for (i = 0; i < errorCorrectLength; i += 1) {
      a = a.multiply(new QRPolynomial([1, gexp(i)], 0));
    }
    return a;
  }

  function getRSBlocks(version, errorCorrection) {
    var table = RS_BLOCK_TABLE[version] && RS_BLOCK_TABLE[version][errorCorrection];
    if (!table) {
      throw new Error("Unsupported QR version or error correction level.");
    }
    var blocks = [];
    var i;
    var j;
    for (i = 0; i < table.length; i += 3) {
      var count = table[i];
      var totalCount = table[i + 1];
      var dataCount = table[i + 2];
      for (j = 0; j < count; j += 1) {
        blocks.push({
          totalCount: totalCount,
          dataCount: dataCount
        });
      }
    }
    return blocks;
  }

  function getTotalDataCount(version, errorCorrection) {
    var blocks = getRSBlocks(version, errorCorrection);
    return blocks.reduce(function (sum, block) {
      return sum + block.dataCount;
    }, 0);
  }

  function getDataMode(text) {
    // TODO: Add QR mixed segmentation for payloads that combine long numeric
    // or alphanumeric runs with short Unicode/Byte segments. Current selection
    // intentionally uses one safe mode for the full payload.
    var value = String(text == null ? "" : text);
    var i;
    if (value.length && /^[0-9]+$/.test(value)) {
      return MODE_NUMERIC;
    }
    if (value.length) {
      for (i = 0; i < value.length; i += 1) {
        if (ALPHANUMERIC_CHARSET.indexOf(value.charAt(i)) === -1) {
          return MODE_BYTE;
        }
      }
      return MODE_ALPHANUMERIC;
    }
    return MODE_BYTE;
  }

  function getDataModeName(mode) {
    if (mode === MODE_NUMERIC) {
      return "numeric";
    }
    if (mode === MODE_ALPHANUMERIC) {
      return "alphanumeric";
    }
    return "byte";
  }

  function getCharCountBits(mode, version) {
    if (mode === MODE_NUMERIC) {
      if (version < 10) {
        return 10;
      }
      if (version < 27) {
        return 12;
      }
      return 14;
    }
    if (mode === MODE_ALPHANUMERIC) {
      if (version < 10) {
        return 9;
      }
      if (version < 27) {
        return 11;
      }
      return 13;
    }
    return version < 10 ? 8 : 16;
  }

  function getDataCharCount(text, mode) {
    if (mode === MODE_BYTE) {
      return utf8Bytes(text).length;
    }
    return String(text == null ? "" : text).length;
  }

  function getEncodedDataBitLength(text, mode, version) {
    var value = String(text == null ? "" : text);
    var count = getDataCharCount(value, mode);
    var bits = 4 + getCharCountBits(mode, version);
    if (mode === MODE_NUMERIC) {
      bits += Math.floor(count / 3) * 10;
      if (count % 3 === 2) {
        bits += 7;
      } else if (count % 3 === 1) {
        bits += 4;
      }
      return bits;
    }
    if (mode === MODE_ALPHANUMERIC) {
      bits += Math.floor(count / 2) * 11;
      if (count % 2) {
        bits += 6;
      }
      return bits;
    }
    return bits + count * 8;
  }

  function writeDataBits(buffer, text, mode) {
    var value = String(text == null ? "" : text);
    var i;
    var group;
    var first;
    var second;
    var bytes;
    if (mode === MODE_NUMERIC) {
      for (i = 0; i < value.length; i += 3) {
        group = value.slice(i, i + 3);
        buffer.put(Number(group), group.length === 3 ? 10 : group.length === 2 ? 7 : 4);
      }
      return;
    }
    if (mode === MODE_ALPHANUMERIC) {
      for (i = 0; i < value.length; i += 2) {
        first = ALPHANUMERIC_CHARSET.indexOf(value.charAt(i));
        second = i + 1 < value.length ? ALPHANUMERIC_CHARSET.indexOf(value.charAt(i + 1)) : -1;
        if (second >= 0) {
          buffer.put(first * 45 + second, 11);
        } else {
          buffer.put(first, 6);
        }
      }
      return;
    }
    bytes = utf8Bytes(value);
    for (i = 0; i < bytes.length; i += 1) {
      buffer.put(bytes[i], 8);
    }
  }

  function getLengthBits(version) {
    return getCharCountBits(MODE_BYTE, version);
  }

  function chooseVersion(text, mode, errorCorrection) {
    var version;
    for (version = 1; version <= 40; version += 1) {
      var totalBits = getTotalDataCount(version, errorCorrection) * 8;
      var needed = getEncodedDataBitLength(text, mode, version);
      if (needed <= totalBits) {
        return version;
      }
    }
    throw new Error("Nội dung quá dài cho QR Code.");
  }

  function createData(text, version, errorCorrection, mode) {
    var rsBlocks = getRSBlocks(version, errorCorrection);
    var buffer = new BitBuffer();
    var i;
    var j;
    var maxDataCount = getTotalDataCount(version, errorCorrection);
    buffer.put(mode, 4);
    buffer.put(getDataCharCount(text, mode), getCharCountBits(mode, version));
    writeDataBits(buffer, text, mode);
    if (buffer.length + 4 <= maxDataCount * 8) {
      buffer.put(0, 4);
    }
    while (buffer.length % 8 !== 0) {
      buffer.putBit(false);
    }
    var padIndex = 0;
    while (buffer.buffer.length < maxDataCount) {
      buffer.put(padIndex % 2 === 0 ? PAD0 : PAD1, 8);
      padIndex += 1;
    }

    var offset = 0;
    var maxDcCount = 0;
    var maxEcCount = 0;
    var dcdata = new Array(rsBlocks.length);
    var ecdata = new Array(rsBlocks.length);
    for (i = 0; i < rsBlocks.length; i += 1) {
      var dcCount = rsBlocks[i].dataCount;
      var ecCount = rsBlocks[i].totalCount - dcCount;
      maxDcCount = Math.max(maxDcCount, dcCount);
      maxEcCount = Math.max(maxEcCount, ecCount);
      dcdata[i] = new Array(dcCount);
      for (j = 0; j < dcdata[i].length; j += 1) {
        dcdata[i][j] = 0xff & buffer.buffer[j + offset];
      }
      offset += dcCount;
      var rsPoly = getErrorCorrectPolynomial(ecCount);
      var rawPoly = new QRPolynomial(dcdata[i], rsPoly.getLength() - 1);
      var modPoly = rawPoly.mod(rsPoly);
      ecdata[i] = new Array(rsPoly.getLength() - 1);
      for (j = 0; j < ecdata[i].length; j += 1) {
        var modIndex = j + modPoly.getLength() - ecdata[i].length;
        ecdata[i][j] = modIndex >= 0 ? modPoly.get(modIndex) : 0;
      }
    }

    var data = [];
    for (i = 0; i < maxDcCount; i += 1) {
      for (j = 0; j < rsBlocks.length; j += 1) {
        if (i < dcdata[j].length) {
          data.push(dcdata[j][i]);
        }
      }
    }
    for (i = 0; i < maxEcCount; i += 1) {
      for (j = 0; j < rsBlocks.length; j += 1) {
        if (i < ecdata[j].length) {
          data.push(ecdata[j][i]);
        }
      }
    }
    return data;
  }

  function getAlignmentPatternPositions(version) {
    if (version === 1) {
      return [];
    }
    var size = version * 4 + 17;
    var count = Math.floor(version / 7) + 2;
    var positions = [6];
    var step;
    if (count === 2) {
      positions.push(size - 7);
      return positions;
    }
    step = version === 32 ? 26 : Math.ceil((size - 13) / (count - 1) / 2) * 2;
    for (var pos = size - 7; positions.length < count; pos -= step) {
      positions.splice(1, 0, pos);
    }
    return positions;
  }

  function getBCHDigit(data) {
    var digit = 0;
    while (data !== 0) {
      digit += 1;
      data >>>= 1;
    }
    return digit;
  }

  function getBCHTypeInfo(data) {
    var d = data << 10;
    var g = 0x537;
    while (getBCHDigit(d) - getBCHDigit(g) >= 0) {
      d ^= g << (getBCHDigit(d) - getBCHDigit(g));
    }
    return (data << 10 | d) ^ 0x5412;
  }

  function getBCHTypeNumber(data) {
    var d = data << 12;
    var g = 0x1f25;
    while (getBCHDigit(d) - getBCHDigit(g) >= 0) {
      d ^= g << (getBCHDigit(d) - getBCHDigit(g));
    }
    return data << 12 | d;
  }

  function getMask(maskPattern, row, col) {
    switch (maskPattern) {
      case 0:
        return (row + col) % 2 === 0;
      case 1:
        return row % 2 === 0;
      case 2:
        return col % 3 === 0;
      case 3:
        return (row + col) % 3 === 0;
      case 4:
        return (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0;
      case 5:
        return (row * col) % 2 + (row * col) % 3 === 0;
      case 6:
        return ((row * col) % 2 + (row * col) % 3) % 2 === 0;
      case 7:
        return ((row + col) % 2 + (row * col) % 3) % 2 === 0;
      default:
        throw new Error("maskPattern:" + maskPattern);
    }
  }

  function makeQRCode(text, options) {
    var mode = getDataMode(text);
    var version = options.version === "auto" ? chooseVersion(text, mode, options.errorCorrection) : options.version;
    var totalBits = getTotalDataCount(version, options.errorCorrection) * 8;
    var requiredBits = getEncodedDataBitLength(text, mode, version);
    if (requiredBits > totalBits) {
      throw new Error("Nội dung vượt quá dung lượng của version QR đã chọn.");
    }
    var data = createData(text, version, options.errorCorrection, mode);
    var selectedMask = options.maskPattern === "auto" ? null : options.maskPattern;
    var best;
    var bestLostPoint = Infinity;
    var mask;
    if (selectedMask !== null) {
      best = buildMatrix(version, options.errorCorrection, data, selectedMask);
    } else {
      for (mask = 0; mask < 8; mask += 1) {
        var candidate = buildMatrix(version, options.errorCorrection, data, mask);
        var lost = getLostPoint(candidate.modules);
        if (lost < bestLostPoint) {
          bestLostPoint = lost;
          best = candidate;
        }
      }
    }
    best.dataMode = getDataModeName(mode);
    best.dataCodewords = data.length;
    return best;
  }

  function buildMatrix(version, errorCorrection, data, maskPattern) {
    var moduleCount = version * 4 + 17;
    var modules = createMatrix(moduleCount, null);
    var isFunction = createMatrix(moduleCount, false);

    function setModule(row, col, value) {
      modules[row][col] = value;
      isFunction[row][col] = true;
    }

    function setupFinder(row, col) {
      var r;
      var c;
      for (r = -1; r <= 7; r += 1) {
        if (row + r <= -1 || moduleCount <= row + r) {
          continue;
        }
        for (c = -1; c <= 7; c += 1) {
          if (col + c <= -1 || moduleCount <= col + c) {
            continue;
          }
          if (
            (0 <= r && r <= 6 && (c === 0 || c === 6)) ||
            (0 <= c && c <= 6 && (r === 0 || r === 6)) ||
            (2 <= r && r <= 4 && 2 <= c && c <= 4)
          ) {
            setModule(row + r, col + c, true);
          } else {
            setModule(row + r, col + c, false);
          }
        }
      }
    }

    function setupTimingPattern() {
      var i;
      for (i = 8; i < moduleCount - 8; i += 1) {
        if (!isFunction[i][6]) {
          setModule(i, 6, i % 2 === 0);
        }
        if (!isFunction[6][i]) {
          setModule(6, i, i % 2 === 0);
        }
      }
    }

    function overlapsFinderAlignmentCenter(row, col) {
      var last = moduleCount - 7;
      return (
        (row === 6 && col === 6) ||
        (row === 6 && col === last) ||
        (row === last && col === 6)
      );
    }

    function setupAlignmentPatterns() {
      var positions = getAlignmentPatternPositions(version);
      var i;
      var j;
      var row;
      var col;
      var r;
      var c;
      for (i = 0; i < positions.length; i += 1) {
        row = positions[i];
        for (j = 0; j < positions.length; j += 1) {
          col = positions[j];
          if (overlapsFinderAlignmentCenter(row, col)) {
            continue;
          }
          for (r = -2; r <= 2; r += 1) {
            for (c = -2; c <= 2; c += 1) {
              setModule(
                row + r,
                col + c,
                r === -2 || r === 2 || c === -2 || c === 2 || (r === 0 && c === 0)
              );
            }
          }
        }
      }
    }

    function setupDarkModule() {
      setModule(moduleCount - 8, 8, true);
    }

    function setupVersionInfo() {
      if (version < 7) {
        return;
      }
      var bits = getBCHTypeNumber(version);
      var i;
      var row;
      var col;
      for (i = 0; i < 18; i += 1) {
        var mod = ((bits >> i) & 1) === 1;
        row = Math.floor(i / 3);
        col = i % 3 + moduleCount - 8 - 3;
        setModule(row, col, mod);
        setModule(col, row, mod);
      }
    }

    function setupFormatInfo() {
      var bits = getBCHTypeInfo((ERROR_LEVEL_BITS[errorCorrection] << 3) | maskPattern);
      var i;
      var mod;
      for (i = 0; i < 15; i += 1) {
        mod = ((bits >> i) & 1) === 1;
        if (i < 6) {
          setModule(i, 8, mod);
        } else if (i < 8) {
          setModule(i + 1, 8, mod);
        } else {
          setModule(moduleCount - 15 + i, 8, mod);
        }
      }
      for (i = 0; i < 15; i += 1) {
        mod = ((bits >> i) & 1) === 1;
        if (i < 8) {
          setModule(8, moduleCount - i - 1, mod);
        } else if (i < 9) {
          setModule(8, 15 - i, mod);
        } else {
          setModule(8, 15 - i - 1, mod);
        }
      }
      setModule(moduleCount - 8, 8, true);
    }

    function mapDataBits() {
      var inc = -1;
      var row = moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var col;
      var c;
      for (col = moduleCount - 1; col > 0; col -= 2) {
        if (col === 6) {
          col -= 1;
        }
        while (true) {
          for (c = 0; c < 2; c += 1) {
            if (!isFunction[row][col - c]) {
              var dark = false;
              if (byteIndex < data.length) {
                dark = ((data[byteIndex] >>> bitIndex) & 1) === 1;
              }
              if (getMask(maskPattern, row, col - c)) {
                dark = !dark;
              }
              modules[row][col - c] = dark;
              bitIndex -= 1;
              if (bitIndex === -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }

    setupFinder(0, 0);
    setupFinder(moduleCount - 7, 0);
    setupFinder(0, moduleCount - 7);
    setupTimingPattern();
    setupAlignmentPatterns();
    setupDarkModule();
    setupVersionInfo();
    setupFormatInfo();
    mapDataBits();

    return {
      version: version,
      errorCorrection: errorCorrection,
      maskPattern: maskPattern,
      moduleCount: moduleCount,
      modules: modules,
      isFunction: isFunction
    };
  }

  function getLostPoint(modules) {
    var size = modules.length;
    var penalty = 0;
    var row;
    var col;

    function countRuns(getCell) {
      var r;
      var last = null;
      var runLength = 0;
      var localPenalty = 0;
      for (r = 0; r < size; r += 1) {
        var value = getCell(r);
        if (value === last) {
          runLength += 1;
        } else {
          if (runLength >= 5) {
            localPenalty += 3 + (runLength - 5);
          }
          last = value;
          runLength = 1;
        }
      }
      if (runLength >= 5) {
        localPenalty += 3 + (runLength - 5);
      }
      return localPenalty;
    }

    for (row = 0; row < size; row += 1) {
      penalty += countRuns(function (colIndex) {
        return modules[row][colIndex];
      });
    }
    for (col = 0; col < size; col += 1) {
      penalty += countRuns(function (rowIndex) {
        return modules[rowIndex][col];
      });
    }

    for (row = 0; row < size - 1; row += 1) {
      for (col = 0; col < size - 1; col += 1) {
        var count =
          (modules[row][col] ? 1 : 0) +
          (modules[row + 1][col] ? 1 : 0) +
          (modules[row][col + 1] ? 1 : 0) +
          (modules[row + 1][col + 1] ? 1 : 0);
        if (count === 0 || count === 4) {
          penalty += 3;
        }
      }
    }

    function hasWhiteSegment(line, start, end) {
      if (start < 0 || end > line.length) {
        return false;
      }
      for (var i = start; i < end; i += 1) {
        if (line[i]) {
          return false;
        }
      }
      return true;
    }

    function penaltyForPattern(line) {
      var p = 0;
      var i;
      for (i = 0; i <= line.length - 7; i += 1) {
        if (
          line[i] &&
          !line[i + 1] &&
          line[i + 2] &&
          line[i + 3] &&
          line[i + 4] &&
          !line[i + 5] &&
          line[i + 6]
        ) {
          if (hasWhiteSegment(line, i - 4, i) || hasWhiteSegment(line, i + 7, i + 11)) {
            p += 40;
          }
        }
      }
      return p;
    }

    for (row = 0; row < size; row += 1) {
      penalty += penaltyForPattern(modules[row]);
    }
    for (col = 0; col < size; col += 1) {
      var column = [];
      for (row = 0; row < size; row += 1) {
        column.push(modules[row][col]);
      }
      penalty += penaltyForPattern(column);
    }

    var darkCount = 0;
    for (row = 0; row < size; row += 1) {
      for (col = 0; col < size; col += 1) {
        if (modules[row][col]) {
          darkCount += 1;
        }
      }
    }
    var totalCount = size * size;
    var k = Math.abs((darkCount * 100) / totalCount - 50) / 5;
    penalty += Math.floor(k) * 10;
    return penalty;
  }

  function formatNumber(value) {
    return Number(value.toFixed(3)).toString();
  }

  function createSvgPath(commands) {
    return commands.join(" ");
  }

  function roundedRectPath(x, y, width, height, radii) {
    var tl = clamp(radii.tl || 0, 0, Math.min(width, height) / 2);
    var tr = clamp(radii.tr || 0, 0, Math.min(width, height) / 2);
    var br = clamp(radii.br || 0, 0, Math.min(width, height) / 2);
    var bl = clamp(radii.bl || 0, 0, Math.min(width, height) / 2);
    return createSvgPath([
      "M", formatNumber(x + tl), formatNumber(y),
      "H", formatNumber(x + width - tr),
      tr ? "Q " + formatNumber(x + width) + " " + formatNumber(y) + " " + formatNumber(x + width) + " " + formatNumber(y + tr) : "",
      "V", formatNumber(y + height - br),
      br ? "Q " + formatNumber(x + width) + " " + formatNumber(y + height) + " " + formatNumber(x + width - br) + " " + formatNumber(y + height) : "",
      "H", formatNumber(x + bl),
      bl ? "Q " + formatNumber(x) + " " + formatNumber(y + height) + " " + formatNumber(x) + " " + formatNumber(y + height - bl) : "",
      "V", formatNumber(y + tl),
      tl ? "Q " + formatNumber(x) + " " + formatNumber(y) + " " + formatNumber(x + tl) + " " + formatNumber(y) : "",
      "Z"
    ].filter(Boolean));
  }

  function diamondPath(x, y, size) {
    var cx = x + size / 2;
    var cy = y + size / 2;
    return createSvgPath([
      "M", formatNumber(cx), formatNumber(y),
      "L", formatNumber(x + size), formatNumber(cy),
      "L", formatNumber(cx), formatNumber(y + size),
      "L", formatNumber(x), formatNumber(cy),
      "Z"
    ]);
  }

  function polygonPath(points) {
    var commands = ["M", formatNumber(points[0][0]), formatNumber(points[0][1])];
    var i;
    for (i = 1; i < points.length; i += 1) {
      commands.push("L", formatNumber(points[i][0]), formatNumber(points[i][1]));
    }
    commands.push("Z");
    return createSvgPath(commands);
  }

  function circlePath(cx, cy, r) {
    return createSvgPath([
      "M", formatNumber(cx + r), formatNumber(cy),
      "A", formatNumber(r), formatNumber(r), "0 1 0", formatNumber(cx - r), formatNumber(cy),
      "A", formatNumber(r), formatNumber(r), "0 1 0", formatNumber(cx + r), formatNumber(cy),
      "Z"
    ]);
  }

  function octagonPath(x, y, size, insetRatio) {
    var inset = size * insetRatio;
    return polygonPath([
      [x + inset, y],
      [x + size - inset, y],
      [x + size, y + inset],
      [x + size, y + size - inset],
      [x + size - inset, y + size],
      [x + inset, y + size],
      [x, y + size - inset],
      [x, y + inset]
    ]);
  }

  function hexagonPath(x, y, size) {
    return polygonPath([
      [x + size * 0.25, y],
      [x + size * 0.75, y],
      [x + size, y + size * 0.5],
      [x + size * 0.75, y + size],
      [x + size * 0.25, y + size],
      [x, y + size * 0.5]
    ]);
  }

  function softDiamondPath(x, y, size) {
    var inset = size * 0.18;
    return polygonPath([
      [x + size * 0.5, y],
      [x + size - inset, y + inset],
      [x + size, y + size * 0.5],
      [x + size - inset, y + size - inset],
      [x + size * 0.5, y + size],
      [x + inset, y + size - inset],
      [x, y + size * 0.5],
      [x + inset, y + inset]
    ]);
  }

  function shieldPath(x, y, size) {
    return createSvgPath([
      "M", formatNumber(x + size * 0.18), formatNumber(y + size * 0.1),
      "Q", formatNumber(x + size * 0.5), formatNumber(y - size * 0.02), formatNumber(x + size * 0.82), formatNumber(y + size * 0.1),
      "L", formatNumber(x + size * 0.88), formatNumber(y + size * 0.46),
      "Q", formatNumber(x + size * 0.86), formatNumber(y + size * 0.78), formatNumber(x + size * 0.5), formatNumber(y + size),
      "Q", formatNumber(x + size * 0.14), formatNumber(y + size * 0.78), formatNumber(x + size * 0.12), formatNumber(y + size * 0.46),
      "Z"
    ]);
  }

  function ringPath(x, y, size, innerRatio) {
    var outer = circlePath(x + size / 2, y + size / 2, size / 2);
    var inner = circlePath(x + size / 2, y + size / 2, size * innerRatio / 2);
    return '<path fill-rule="evenodd" d="' + outer + " " + inner + '"/>';
  }

  function diamondRingPath(x, y, size, innerRatio) {
    var inset = size * (1 - innerRatio) / 2;
    var outer = diamondPath(x, y, size);
    var inner = diamondPath(x + inset, y + inset, size - inset * 2);
    return '<path fill-rule="evenodd" d="' + outer + " " + inner + '"/>';
  }

  function plusPath(x, y, width, height, thickness) {
    var cx = x + width / 2;
    var cy = y + height / 2;
    var half = thickness / 2;
    return polygonPath([
      [cx - half, y],
      [cx + half, y],
      [cx + half, cy - half],
      [x + width, cy - half],
      [x + width, cy + half],
      [cx + half, cy + half],
      [cx + half, y + height],
      [cx - half, y + height],
      [cx - half, cy + half],
      [x, cy + half],
      [x, cy - half],
      [cx - half, cy - half]
    ]);
  }

  function xPath(x, y, width, height, thickness) {
    var cx = x + width / 2;
    var cy = y + height / 2;
    var half = thickness / 2;
    return createSvgPath([
      "M", formatNumber(x + half), formatNumber(y),
      "L", formatNumber(cx), formatNumber(cy - half),
      "L", formatNumber(x + width - half), formatNumber(y),
      "L", formatNumber(x + width), formatNumber(y + half),
      "L", formatNumber(cx + half), formatNumber(cy),
      "L", formatNumber(x + width), formatNumber(y + height - half),
      "L", formatNumber(x + width - half), formatNumber(y + height),
      "L", formatNumber(cx), formatNumber(cy + half),
      "L", formatNumber(x + half), formatNumber(y + height),
      "L", formatNumber(x), formatNumber(y + height - half),
      "L", formatNumber(cx - half), formatNumber(cy),
      "L", formatNumber(x), formatNumber(y + half),
      "Z"
    ]);
  }

  function kitePath(x, y, width, height) {
    return polygonPath([
      [x + width * 0.5, y],
      [x + width, y + height * 0.35],
      [x + width * 0.62, y + height],
      [x, y + height * 0.62]
    ]);
  }

  function dropPath(x, y, size) {
    return createSvgPath([
      "M", formatNumber(x + size * 0.5), formatNumber(y),
      "C", formatNumber(x + size * 0.88), formatNumber(y + size * 0.18), formatNumber(x + size), formatNumber(y + size * 0.44), formatNumber(x + size * 0.5), formatNumber(y + size),
      "C", formatNumber(x), formatNumber(y + size * 0.44), formatNumber(x + size * 0.12), formatNumber(y + size * 0.18), formatNumber(x + size * 0.5), formatNumber(y),
      "Z"
    ]);
  }

  function flowerPath(x, y, size) {
    var cx = x + size / 2;
    var cy = y + size / 2;
    var petal = size * 0.24;
    return createSvgPath([
      circlePath(cx, y + petal + size * 0.04, petal),
      circlePath(x + size - petal - size * 0.04, cy, petal),
      circlePath(cx, y + size - petal - size * 0.04, petal),
      circlePath(x + petal + size * 0.04, cy, petal),
      circlePath(cx, cy, size * 0.2)
    ]);
  }

  function starPath(x, y, width, height) {
    var cx = x + width / 2;
    var cy = y + height / 2;
    var outer = Math.min(width, height) * 0.5;
    var inner = outer * 0.48;
    var points = [];
    var i;
    for (i = 0; i < 10; i += 1) {
      var angle = -Math.PI / 2 + i * Math.PI / 5;
      var radius = i % 2 === 0 ? outer : inner;
      points.push([
        cx + Math.cos(angle) * radius,
        cy + Math.sin(angle) * radius
      ]);
    }
    var commands = ["M", formatNumber(points[0][0]), formatNumber(points[0][1])];
    for (i = 1; i < points.length; i += 1) {
      commands.push("L", formatNumber(points[i][0]), formatNumber(points[i][1]));
    }
    commands.push("Z");
    return createSvgPath(commands);
  }

  function heartPath(x, y, width, height) {
    var cx = x + width / 2;
    return createSvgPath([
      "M", formatNumber(cx), formatNumber(y + height * 0.92),
      "C", formatNumber(x + width * 1.02), formatNumber(y + height * 0.68), formatNumber(x + width * 0.92), formatNumber(y + height * 0.16), formatNumber(cx), formatNumber(y + height * 0.34),
      "C", formatNumber(x + width * 0.08), formatNumber(y + height * 0.16), formatNumber(x - width * 0.02), formatNumber(y + height * 0.68), formatNumber(cx), formatNumber(y + height * 0.92),
      "Z"
    ]);
  }

  function leafPath(x, y, size, corner) {
    var base = size * 0.16;
    var accent = size * 0.38;
    var radii = { tl: base, tr: base, br: base, bl: base };
    radii[corner] = accent;
    return roundedRectPath(x, y, size, size, radii);
  }

  function getFinderBoxes(moduleCount) {
    return [
      { row: 0, col: 0, corner: "br" },
      { row: 0, col: moduleCount - 7, corner: "tr" },
      { row: moduleCount - 7, col: 0, corner: "bl" }
    ];
  }

  function isInsideFinder(row, col, moduleCount) {
    return (
      (row < 7 && col < 7) ||
      (row < 7 && col >= moduleCount - 7) ||
      (row >= moduleCount - 7 && col < 7)
    );
  }

  function getEffectiveHiddenSizeRatio(config, moduleCount) {
    var ratio = clamp(toFiniteNumber(config.logo.underlaySize, DEFAULTS.logo.underlaySize), 0.2, 1);
    var maxRatio = 0.94;
    if (!(config.logo.hiddenAutoFix && config.scanSafeMode)) {
      return ratio;
    }
    if (moduleCount >= 37) {
      maxRatio = 0.72;
    } else if (moduleCount >= 33) {
      maxRatio = 0.76;
    } else if (moduleCount >= 29) {
      maxRatio = 0.8;
    } else if (moduleCount >= 25) {
      maxRatio = 0.84;
    } else if (moduleCount >= 21) {
      maxRatio = 0.88;
    }
    return Math.min(ratio, maxRatio);
  }

  function getRenderMetrics(config, moduleCount) {
    var totalModules = moduleCount + config.margin * 2;
    var moduleSize = config.size / totalModules;
    var totalSize = config.size;
    if (config.pixelPerfect) {
      moduleSize = Math.max(1, Math.round(config.size / totalModules));
      totalSize = moduleSize * totalModules;
    }
    return {
      requestedSize: config.size,
      totalSize: totalSize,
      actualSize: totalSize,
      totalModules: totalModules,
      moduleSize: moduleSize,
      offset: config.margin * moduleSize,
      symbolRect: {
        x: config.margin * moduleSize,
        y: config.margin * moduleSize,
        width: moduleCount * moduleSize,
        height: moduleCount * moduleSize
      }
    };
  }

  function getSnappedGridEdges(totalSize, totalModules) {
    var edges = new Array(totalModules + 1);
    var i;
    for (i = 0; i <= totalModules; i += 1) {
      edges[i] = Math.round((i * totalSize) / totalModules);
    }
    edges[0] = 0;
    edges[totalModules] = totalSize;
    return edges;
  }

  function getSnappedCellRect(edges, margin, row, col) {
    var x0 = edges[margin + col];
    var y0 = edges[margin + row];
    var x1 = edges[margin + col + 1];
    var y1 = edges[margin + row + 1];
    return {
      x: x0,
      y: y0,
      width: Math.max(0, x1 - x0),
      height: Math.max(0, y1 - y0)
    };
  }

  function snappedRectMarkup(rect) {
    return (
      '<rect data-qrc-snap="1" x="' + rect.x +
      '" y="' + rect.y +
      '" width="' + rect.width +
      '" height="' + rect.height +
      '"/>'
    );
  }

  function shouldSnapSquareModules(config) {
    // Square cells must share integer edges even alongside smooth curved eyes
    // or joined shapes. Fractional isolated fills expose antialiasing seams.
    return Boolean(config.snapSquareModules || config.scanSafeMode ||
      [config.moduleStyle].concat(config.moduleAltStyles || []).some(function (style) {
        return style === "square" || isRoundedGridStyle(style);
      }));
  }

  function isRoundedGridStyle(style) {
    return ["rounded", "extra-rounded", "classy", "classy-rounded"].indexOf(style) >= 0;
  }

  // Neighbor-aware rounded cells become full squares in the interior. Treat
  // their straight edges exactly like square modules, including safe-mode
  // substitutions, without making curved outlines or dotted styles jagged.
  function isSolidGridCell(style, row, col, modules, config) {
    if (style === "square") return true;
    if (!isRoundedGridStyle(style)) return false;
    var r = getModuleRadii(style, 1, getNeighbor(modules, row - 1, col),
      getNeighbor(modules, row, col + 1), getNeighbor(modules, row + 1, col),
      getNeighbor(modules, row, col - 1), config);
    return !r.tl && !r.tr && !r.br && !r.bl;
  }

  function roundedGridGeometry(style, row, col, moduleSize, modules, config, scaleFactor) {
    if (!isRoundedGridStyle(style) || (scaleFactor != null && scaleFactor !== 1)) return null;
    var total = modules.length + config.margin * 2;
    var size = config.pixelPerfect ? moduleSize * total : config.size;
    var x = Math.round((config.margin + col) * size / total);
    var y = Math.round((config.margin + row) * size / total);
    var w = Math.round((config.margin + col + 1) * size / total) - x;
    var h = Math.round((config.margin + row + 1) * size / total) - y;
    var up = getNeighbor(modules, row - 1, col), right = getNeighbor(modules, row, col + 1);
    var down = getNeighbor(modules, row + 1, col), left = getNeighbor(modules, row, col - 1);
    var rects = [];
    // These half-cell rectangles lie entirely inside the rounded outline.
    // Crisp straight edges prevent hairlines when an SVG is scaled or zoomed.
    if (up) rects.push({ x: x, y: y, width: w, height: h / 2 });
    if (right) rects.push({ x: x + w / 2, y: y, width: w / 2, height: h });
    if (down) rects.push({ x: x, y: y + h / 2, width: w, height: h / 2 });
    if (left) rects.push({ x: x, y: y, width: w / 2, height: h });
    return { x: x, y: y, width: w, height: h, rects: rects,
      radii: getModuleRadii(style, Math.min(w, h), up, right, down, left, config) };
  }

  function getLogoRect(config, moduleSize, totalSize, moduleCount) {
    if (!config.logo || !config.logo.src) {
      return null;
    }
    var symbolSize = totalSize - config.margin * moduleSize * 2;
    if (config.logo.mode === "underlay") {
      var hiddenSize = symbolSize * getEffectiveHiddenSizeRatio(config, moduleCount || 21);
      return {
        mode: "underlay",
        symbolX: config.margin * moduleSize,
        symbolY: config.margin * moduleSize,
        symbolSize: symbolSize,
        x: config.margin * moduleSize + (symbolSize - hiddenSize) / 2,
        y: config.margin * moduleSize + (symbolSize - hiddenSize) / 2,
        width: hiddenSize,
        height: hiddenSize
      };
    }
    if (config.logo.mode === "watermark") {
      return {
        mode: "watermark",
        symbolX: config.margin * moduleSize,
        symbolY: config.margin * moduleSize,
        symbolSize: symbolSize,
        x: config.margin * moduleSize,
        y: config.margin * moduleSize,
        width: symbolSize,
        height: symbolSize
      };
    }
    if (config.logo.mode === "image-fill" || config.logo.mode === "resample-image") {
      return {
        mode: config.logo.mode,
        symbolX: config.margin * moduleSize,
        symbolY: config.margin * moduleSize,
        symbolSize: symbolSize,
        x: config.margin * moduleSize,
        y: config.margin * moduleSize,
        width: symbolSize,
        height: symbolSize
      };
    }
    var logoSize = symbolSize * config.logo.size;
    var padded = logoSize * (1 + config.logo.padding * 2);
    return {
      mode: "center",
      size: logoSize,
      paddedSize: padded,
      paddedX: (totalSize - padded) / 2,
      paddedY: (totalSize - padded) / 2,
      imageX: (totalSize - logoSize) / 2,
      imageY: (totalSize - logoSize) / 2,
      radius: padded * config.logo.radius
    };
  }

  function getPaintCoords(angle) {
    var radians = ((angle % 360) * Math.PI) / 180;
    var x = Math.cos(radians);
    var y = Math.sin(radians);
    return {
      x1: 0.5 - x * 0.5,
      y1: 0.5 - y * 0.5,
      x2: 0.5 + x * 0.5,
      y2: 0.5 + y * 0.5
    };
  }

  function radialPaintCoords(paint, bounds) {
    var radius = Math.max(bounds.width, bounds.height) * paint.radius;
    return {
      cx: bounds.x + bounds.width * paint.centerX,
      cy: bounds.y + bounds.height * paint.centerY,
      fx: bounds.x + bounds.width * paint.focalX,
      fy: bounds.y + bounds.height * paint.focalY,
      r: radius,
      fr: radius * paint.innerRadius
    };
  }

  function createStopMarkup(stops) {
    return stops.map(function (stop) {
      return '<stop offset="' + formatNumber(stop.offset * 100) + '%" stop-color="' + escapeXml(stop.color) + '"/>';
    }).join("");
  }

  function sampleStopColor(stops, ratio) {
    var i;
    var lower = stops[0];
    var upper = stops[stops.length - 1];
    var target = clamp(ratio, 0, 1);
    for (i = 0; i < stops.length - 1; i += 1) {
      if (target >= stops[i].offset && target <= stops[i + 1].offset) {
        lower = stops[i];
        upper = stops[i + 1];
        break;
      }
    }
    if (upper.offset === lower.offset) {
      return parseColorString(lower.color);
    }
    return interpolateColors(
      parseColorString(lower.color),
      parseColorString(upper.color),
      (target - lower.offset) / (upper.offset - lower.offset)
    );
  }

  function samplePaintColor(paint, relX, relY) {
    if (paint.type === "solid") {
      return parseColorString(paint.color);
    }
    if (paint.type === "radial") {
      var dx = relX - paint.centerX;
      var dy = relY - paint.centerY;
      var radialRatio = Math.sqrt(dx * dx + dy * dy) / Math.max(paint.radius, 0.0001);
      return sampleStopColor(paint.stops, radialRatio);
    }
    var coords = getPaintCoords(paint.angle || 0);
    var vx = coords.x2 - coords.x1;
    var vy = coords.y2 - coords.y1;
    var lengthSq = vx * vx + vy * vy || 1;
    var projection = ((relX - coords.x1) * vx + (relY - coords.y1) * vy) / lengthSq;
    return sampleStopColor(paint.stops, projection);
  }

  function createGradientDef(id, paint, bounds) {
    if (paint.type === "solid") {
      return "";
    }
    if (paint.type === "radial") {
      var radial = radialPaintCoords(paint, bounds);
      return [
        '<radialGradient id="', id,
        '" gradientUnits="userSpaceOnUse"',
        ' cx="', formatNumber(radial.cx),
        '" cy="', formatNumber(radial.cy),
        '" fx="', formatNumber(radial.fx),
        '" fy="', formatNumber(radial.fy),
        '" r="', formatNumber(radial.r),
        '" fr="', formatNumber(radial.fr),
        '">',
        createStopMarkup(paint.stops),
        "</radialGradient>"
      ].join("");
    }
    var coords = getPaintCoords(paint.angle || 0);
    var x1 = bounds.x + coords.x1 * bounds.width;
    var y1 = bounds.y + coords.y1 * bounds.height;
    var x2 = bounds.x + coords.x2 * bounds.width;
    var y2 = bounds.y + coords.y2 * bounds.height;
    return [
      '<linearGradient id="', id,
      '" gradientUnits="userSpaceOnUse"',
      ' x1="', formatNumber(x1),
      '" y1="', formatNumber(y1),
      '" x2="', formatNumber(x2),
      '" y2="', formatNumber(y2),
      '">',
      createStopMarkup(paint.stops),
      "</linearGradient>"
    ].join("");
  }

  function createHiddenLogoPatternDef(id, logoRect, src, background) {
    return [
      '<pattern id="', id,
      '" patternUnits="userSpaceOnUse"',
      ' x="', formatNumber(logoRect.x),
      '" y="', formatNumber(logoRect.y),
      '" width="', formatNumber(logoRect.width),
      '" height="', formatNumber(logoRect.height),
      '">',
      '<rect x="', formatNumber(logoRect.x),
      '" y="', formatNumber(logoRect.y),
      '" width="', formatNumber(logoRect.width),
      '" height="', formatNumber(logoRect.height),
      '" fill="', escapeXml(background),
      '"/>',
      '<image x="', formatNumber(logoRect.x),
      '" y="', formatNumber(logoRect.y),
      '" width="', formatNumber(logoRect.width),
      '" height="', formatNumber(logoRect.height),
      '" href="', escapeXml(src),
      '" preserveAspectRatio="xMidYMid meet"/>',
      "</pattern>"
    ].join("");
  }

  function createHiddenLogoFilterDef(id, effect) {
    var invertMatrix = "-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0";
    if (effect === "invert") {
      return '<filter id="' + id + '" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="' + invertMatrix + '"/></filter>';
    }
    return [
      '<filter id="', id, '" color-interpolation-filters="sRGB">',
      '<feColorMatrix type="matrix" values="', invertMatrix, '" result="inv"/>',
      '<feComponentTransfer in="inv">',
      '<feFuncR type="linear" slope="1.18" intercept="-0.06"/>',
      '<feFuncG type="linear" slope="1.18" intercept="-0.06"/>',
      '<feFuncB type="linear" slope="1.18" intercept="-0.06"/>',
      "</feComponentTransfer>",
      "</filter>"
    ].join("");
  }

  function paintRef(id, paint) {
    return paint.type === "solid" ? paint.color : "url(#" + id + ")";
  }

  function escapeXml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function cssColorWithAlpha(color, alpha) {
    return "rgba(" + clampChannel(color.r) + "," + clampChannel(color.g) + "," + clampChannel(color.b) + "," + clamp(alpha, 0, 1) + ")";
  }

  function fitImageRect(rect, imageWidth, imageHeight) {
    var scale = Math.min(rect.width / imageWidth, rect.height / imageHeight);
    var width = imageWidth * scale;
    var height = imageHeight * scale;
    return {
      x: rect.x + (rect.width - width) / 2,
      y: rect.y + (rect.height - height) / 2,
      width: width,
      height: height
    };
  }

  function fitImageRectMode(rect, imageWidth, imageHeight, mode) {
    var scale;
    if (mode === "stretch") {
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height
      };
    }
    scale = mode === "cover"
      ? Math.max(rect.width / imageWidth, rect.height / imageHeight)
      : Math.min(rect.width / imageWidth, rect.height / imageHeight);
    return {
      x: rect.x + (rect.width - imageWidth * scale) / 2,
      y: rect.y + (rect.height - imageHeight * scale) / 2,
      width: imageWidth * scale,
      height: imageHeight * scale
    };
  }

  function getWatermarkRect(logoRect, config) {
    var size;
    if (!logoRect || logoRect.mode !== "watermark") {
      return null;
    }
    if (config.logo.watermarkPlacement === "center") {
      size = logoRect.symbolSize * config.logo.watermarkSize;
      return {
        x: logoRect.symbolX + (logoRect.symbolSize - size) / 2,
        y: logoRect.symbolY + (logoRect.symbolSize - size) / 2,
        width: size,
        height: size
      };
    }
    return {
      x: logoRect.symbolX,
      y: logoRect.symbolY,
      width: logoRect.symbolSize,
      height: logoRect.symbolSize
    };
  }

  function svgPreserveAspect(mode) {
    if (mode === "cover") {
      return "xMidYMid slice";
    }
    if (mode === "stretch") {
      return "none";
    }
    return "xMidYMid meet";
  }

  function getPixelColor(imageData, width, x, y) {
    var px = clamp(Math.round(x), 0, width - 1);
    var py = clamp(Math.round(y), 0, imageData.length / 4 / width - 1);
    var index = (py * width + px) * 4;
    return {
      r: imageData[index],
      g: imageData[index + 1],
      b: imageData[index + 2],
      a: imageData[index + 3] / 255
    };
  }

  function colorContrast(colorA, colorB) {
    return Math.abs(colorLuma(colorA) - colorLuma(colorB));
  }

  function scaleColorToMinLuma(color, minLuma) {
    var luma = colorLuma(color);
    if (luma >= minLuma) {
      return color;
    }
    return mixColors(color, { r: 255, g: 255, b: 255, a: color.a == null ? 1 : color.a }, clamp((minLuma - luma) / Math.max(1 - luma, 0.0001), 0, 1));
  }

  function sampleHiddenArtworkStats(imageData, width, moduleSize, centerX, centerY) {
    var offsets = [
      [0, 0],
      [-0.28, -0.28],
      [0.28, -0.28],
      [0.28, 0.28],
      [-0.28, 0.28],
      [-0.36, 0],
      [0.36, 0],
      [0, -0.36],
      [0, 0.36]
    ];
    var average = { r: 0, g: 0, b: 0, a: 1 };
    var samples = [];
    var i;
    for (i = 0; i < offsets.length; i += 1) {
      var sample = getPixelColor(imageData, width, centerX + offsets[i][0] * moduleSize, centerY + offsets[i][1] * moduleSize);
      samples.push(sample);
      average.r += sample.r;
      average.g += sample.g;
      average.b += sample.b;
    }
    average.r /= samples.length;
    average.g /= samples.length;
    average.b /= samples.length;
    var averageLuma = colorLuma(average);
    var variance = 0;
    for (i = 0; i < samples.length; i += 1) {
      variance += Math.abs(colorLuma(samples[i]) - averageLuma);
    }
    return {
      average: average,
      variance: variance / samples.length
    };
  }

  function getHiddenMarkerBaseColor(row, col, moduleCount, modules, config, isDark) {
    if (!isDark) {
      return parseColorString(config.logo.hiddenLightColor, parseColorString(config.background, { r: 255, g: 255, b: 255, a: 1 }));
    }
    return parseColorString(getModuleColorValue(row, col, moduleCount, modules, config), { r: 15, g: 23, b: 42, a: 1 });
  }

  function getHiddenFallbackScale(config, isDark) {
    var baseScale = config.logo.hiddenPointScale;
    if (!config.logo.hiddenAutoFix) {
      return baseScale;
    }
    var strength = clamp(toFiniteNumber(config.logo.hiddenFixStrength, DEFAULTS.logo.hiddenFixStrength), 0, 1);
    return clamp(baseScale + (isDark ? 0.07 : 0.04) * strength, baseScale, isDark ? 0.36 : 0.28);
  }

  function chooseHigherContrastColor(candidates, sampleColor) {
    var best = candidates[0];
    var bestScore = -Infinity;
    var i;
    for (i = 0; i < candidates.length; i += 1) {
      var score = colorContrast(candidates[i], sampleColor);
      if (score > bestScore) {
        bestScore = score;
        best = candidates[i];
      }
    }
    return best;
  }

  function getHiddenAdaptiveColor(baseColor, sampleColor, config, isDark) {
    if (!config.logo.hiddenAutoColor) {
      return baseColor;
    }
    var strength = clamp(toFiniteNumber(config.logo.hiddenFixStrength, DEFAULTS.logo.hiddenFixStrength), 0, 1);
    var targetContrast = isDark ? 0.34 : 0.24;
    var baseContrast = colorContrast(baseColor, sampleColor);
    if (baseContrast >= targetContrast * (0.82 - strength * 0.16)) {
      return baseColor;
    }
    var candidates;
    var best;
    var mixRatio = clamp((targetContrast - baseContrast) / targetContrast, 0, 1) * (0.4 + strength * 0.6);
    if (isDark) {
      candidates = [
        scaleColorToMaxLuma(baseColor, Math.min(config.scanSafeMaxLuma, 0.2)),
        scaleColorToMaxLuma(invertColor(sampleColor), Math.min(config.scanSafeMaxLuma, 0.18)),
        scaleColorToMaxLuma(mixColors(baseColor, invertColor(sampleColor), 0.55), Math.min(config.scanSafeMaxLuma, 0.18)),
        scaleColorToMaxLuma(mixColors(baseColor, { r: 0, g: 0, b: 0, a: 1 }, 0.45), Math.min(config.scanSafeMaxLuma, 0.16))
      ];
    } else {
      candidates = [
        scaleColorToMinLuma(baseColor, 0.9),
        scaleColorToMinLuma(parseColorString(config.background, { r: 255, g: 255, b: 255, a: 1 }), 0.95),
        scaleColorToMinLuma(invertColor(sampleColor), 0.9),
        scaleColorToMinLuma(mixColors(baseColor, invertColor(sampleColor), 0.5), 0.9)
      ];
    }
    best = chooseHigherContrastColor(candidates, sampleColor);
    return mixColors(baseColor, best, mixRatio);
  }

  function getHiddenMarkerColorValue(row, col, moduleCount, modules, config, hiddenSurface, moduleSize, offset, isDark) {
    var baseColor = getHiddenMarkerBaseColor(row, col, moduleCount, modules, config, isDark);
    var stats;
    if (!hiddenSurface || !hiddenSurface.imageData) {
      return colorToCss(baseColor);
    }
    stats = sampleHiddenArtworkStats(
      hiddenSurface.imageData,
      hiddenSurface.width,
      moduleSize,
      offset + (col + 0.5) * moduleSize,
      offset + (row + 0.5) * moduleSize
    );
    return colorToCss(getHiddenAdaptiveColor(baseColor, stats.average, config, isDark));
  }

  function getHiddenAutoScale(imageData, width, row, col, moduleSize, offset, markerColor, config, isDark) {
    var baseScale = config.logo.hiddenPointScale;
    if (!config.logo.hiddenAutoFix || !imageData) {
      return getHiddenFallbackScale(config, isDark);
    }
    var centerX = offset + (col + 0.5) * moduleSize;
    var centerY = offset + (row + 0.5) * moduleSize;
    var stats = sampleHiddenArtworkStats(imageData, width, moduleSize, centerX, centerY);
    var contrast = colorContrast(markerColor, stats.average);
    var targetContrast = isDark ? 0.42 : 0.22;
    var contrastSeverity = clamp((targetContrast - contrast) / Math.max(targetContrast, 0.0001), 0, 1);
    var varianceSeverity = clamp((stats.variance - 0.05) / 0.2, 0, 1);
    var strength = clamp(toFiniteNumber(config.logo.hiddenFixStrength, DEFAULTS.logo.hiddenFixStrength), 0, 1);
    var severity = clamp(Math.max(contrastSeverity, varianceSeverity * (isDark ? 0.92 : 0.74)) * (0.45 + strength * 0.9), 0, 1);
    var maxScale = isDark ? 0.88 : 0.76;
    return clamp(baseScale + (maxScale - baseScale) * severity, baseScale, maxScale);
  }

  function rectCacheKey(rect) {
    if (!rect) {
      return "";
    }
    return [
      formatNumber(rect.x || 0),
      formatNumber(rect.y || 0),
      formatNumber(rect.width || rect.symbolSize || 0),
      formatNumber(rect.height || rect.symbolSize || 0),
      formatNumber(rect.symbolX || 0),
      formatNumber(rect.symbolY || 0),
      formatNumber(rect.symbolSize || 0)
    ].join(":");
  }

  function getHiddenArtworkCache(instance, config, totalSize, logoRect) {
    var cache = instance && instance._hiddenArtworkCache;
    if (!cache) {
      return null;
    }
    if (
      cache.src !== config.logo.src ||
      cache.size !== totalSize ||
      cache.opacity !== config.logo.hiddenOpacity ||
      cache.backdrop !== config.logo.hiddenBackdrop ||
      cache.background !== config.background ||
      cache.crossOrigin !== config.logo.crossOrigin ||
      cache.rectKey !== rectCacheKey(logoRect)
    ) {
      return null;
    }
    return cache;
  }

  function getHiddenModuleColor(sampleColor, paintColor, effect) {
    var base = effect === "invert" ? invertColor(sampleColor) : mixColors(invertColor(sampleColor), paintColor, 0.45);
    return scaleColorToMaxLuma(base, 0.34);
  }

  function adjustSaturation(color, amount) {
    var gray = colorLuma(color) * 255;
    return {
      r: gray + (color.r - gray) * amount,
      g: gray + (color.g - gray) * amount,
      b: gray + (color.b - gray) * amount,
      a: color.a
    };
  }

  function adjustContrastColor(color, amount) {
    return {
      r: 128 + (color.r - 128) * amount,
      g: 128 + (color.g - 128) * amount,
      b: 128 + (color.b - 128) * amount,
      a: color.a
    };
  }

  function quantizeChannel(value, step) {
    return clampChannel(Math.round(clampChannel(value) / step) * step);
  }

  function quantizeColor(color, step) {
    var actualStep = Math.max(1, step || 1);
    return {
      r: quantizeChannel(color.r, actualStep),
      g: quantizeChannel(color.g, actualStep),
      b: quantizeChannel(color.b, actualStep),
      a: color.a
    };
  }

  function reduceImageFillColor(color, config, row, col) {
    var step = config.logo.imageFillColorStep;
    var maxColors = config.logo.imageFillMaxColors;
    var bucket;
    if (config.logo.mode === "resample-image" && config.logo.resampleQuantizeColors) {
      step = Math.max(step, 32);
    }
    if (maxColors < 512) {
      bucket = Math.max(1, Math.round(Math.pow(maxColors, 1 / 3)));
      step = Math.max(step, Math.ceil(256 / bucket));
    }
    return quantizeColor(color, step + ((row + col) % 2 === 0 && config.logo.mode === "resample-image" ? 4 : 0));
  }

  function isImageFillMode(mode) {
    return mode === "image-fill" || mode === "resample-image";
  }

  function imageModeProtectsFunctionModules(config) {
    return config.logo.mode === "resample-image"
      ? config.logo.resampleProtectFunctionModules
      : config.logo.imageFillProtectFunctionModules;
  }

  function getImageSampleCache(instance, config, totalSize, mode, logoRect) {
    var cache = instance && instance._imageSampleCache;
    if (!cache) {
      return null;
    }
    if (
      cache.src !== config.logo.src ||
      cache.size !== totalSize ||
      cache.mode !== mode ||
      cache.fitMode !== (mode === "resample-image" ? config.logo.resampleMode : config.logo.imageFillMode) ||
      cache.crossOrigin !== config.logo.crossOrigin ||
      cache.rectKey !== rectCacheKey(logoRect) ||
      cache.background !== config.background
    ) {
      return null;
    }
    return cache;
  }

  function sampleImageSurfaceColor(surface, row, col, moduleSize, offset, sampleMode) {
    var centerX = offset + (col + 0.5) * moduleSize;
    var centerY = offset + (row + 0.5) * moduleSize;
    if (!surface || !surface.imageData) {
      return null;
    }
    if (sampleMode === "average") {
      return sampleHiddenArtworkStats(surface.imageData, surface.width, moduleSize, centerX, centerY).average;
    }
    return getPixelColor(surface.imageData, surface.width, centerX, centerY);
  }

  function getImageFillColorValue(row, col, moduleCount, modules, config, imageSurface, moduleSize, offset) {
    var sampleMode = config.logo.mode === "resample-image" ? config.logo.resampleCell : config.logo.imageFillSample;
    var contrastAmount = config.logo.mode === "resample-image" ? config.logo.resampleContrast : 1;
    var fallback = parseColorString(config.logo.imageFillFallbackColor, { r: 15, g: 23, b: 42, a: 1 });
    var background = parseColorString(config.background, { r: 255, g: 255, b: 255, a: 1 });
    var sample = sampleImageSurfaceColor(imageSurface, row, col, moduleSize, offset, sampleMode);
    var minContrast = config.logo.imageFillMinContrast;
    var color;
    if (!sample) {
      if (config.logo.mode === "resample-image" && !modules[row][col] && config.logo.resampleLightModules) {
        return colorToCss(scaleColorToMinLuma(background, 0.94));
      }
      return colorToCss(scaleColorToMaxLuma(fallback, config.scanSafeMaxLuma));
    }
    color = adjustSaturation(sample, config.logo.imageFillSaturation);
    color = adjustContrastColor(color, contrastAmount);
    if (config.logo.mode === "resample-image") {
      color = reduceImageFillColor(color, config, row, col);
      if (!modules[row][col] && config.logo.resampleLightModules) {
        color = mixColors(parseColorString(config.background, { r: 255, g: 255, b: 255, a: 1 }), color, 1 - config.logo.resampleBackgroundBlend);
        return colorToCss(scaleColorToMinLuma(color, 0.86));
      }
    } else {
      color = reduceImageFillColor(color, config, row, col);
    }
    if (config.logo.imageFillBoostContrast && colorContrast(color, background) < minContrast) {
      color = mixColors(color, fallback, clamp((minContrast - colorContrast(color, background)) / minContrast, 0, 1));
    }
    return colorToCss(scaleColorToMaxLuma(color, config.scanSafeMode ? config.scanSafeMaxLuma : 0.54));
  }

  function shouldUseHiddenLogoEffect(row, col, moduleSize, offset, logoRect) {
    if (!logoRect || logoRect.mode !== "underlay") {
      return false;
    }
    var centerX = offset + (col + 0.5) * moduleSize;
    var centerY = offset + (row + 0.5) * moduleSize;
    return (
      centerX >= logoRect.x &&
      centerX <= logoRect.x + logoRect.width &&
      centerY >= logoRect.y &&
      centerY <= logoRect.y + logoRect.height
    );
  }

  function shouldSkipForLogo(row, col, moduleSize, offset, logoRect) {
    if (!logoRect || logoRect.mode !== "center") {
      return false;
    }
    var centerX = offset + (col + 0.5) * moduleSize;
    var centerY = offset + (row + 0.5) * moduleSize;
    return (
      centerX >= logoRect.paddedX &&
      centerX <= logoRect.paddedX + logoRect.paddedSize &&
      centerY >= logoRect.paddedY &&
      centerY <= logoRect.paddedY + logoRect.paddedSize
    );
  }

  function getNeighbor(modules, row, col) {
    if (row < 0 || col < 0 || row >= modules.length || col >= modules.length) {
      return false;
    }
    return modules[row][col];
  }

  function moduleHash(row, col, seed) {
    var value = (((row + 1) * 73856093) ^ ((col + 1) * 19349663) ^ ((seed || 0) * 83492791)) >>> 0;
    value ^= value >>> 13;
    value = (value * 1274126177) >>> 0;
    return value >>> 0;
  }

  function countOrthogonalNeighbors(modules, row, col) {
    var count = 0;
    count += getNeighbor(modules, row - 1, col) ? 1 : 0;
    count += getNeighbor(modules, row, col + 1) ? 1 : 0;
    count += getNeighbor(modules, row + 1, col) ? 1 : 0;
    count += getNeighbor(modules, row, col - 1) ? 1 : 0;
    return count;
  }

  function getModuleStyleList(config) {
    return [config.moduleStyle].concat(config.moduleAltStyles || []);
  }

  function getModuleStyleAt(row, col, modules, config) {
    var styles = getModuleStyleList(config);
    if (styles.length === 1 || config.moduleShapeMode === "single") {
      return styles[0];
    }
    if (config.moduleShapeMode === "checker") {
      return styles[(row + col) % styles.length];
    }
    if (config.moduleShapeMode === "neighbors") {
      return styles[countOrthogonalNeighbors(modules, row, col) % styles.length];
    }
    return styles[moduleHash(row, col, styles.length) % styles.length];
  }

  function getScanSafeModuleStyle(style, moduleSize, moduleCount, config) {
    if (!config.scanSafeMode) {
      return style;
    }
    if ((config.moduleJoinMode === "hard" || config.moduleJoinMode === "component") && isDelicateModuleStyle(style)) {
      if (moduleCount >= 29 || moduleSize < 12) {
        return "square";
      }
      if (moduleCount >= 21 || moduleSize < 16) {
        return "rounded";
      }
    }
    if (isTinyMarkerStyle(style)) {
      if (moduleCount >= 37 || moduleSize < 9.5) {
        return "square";
      }
      if (moduleCount >= 29 || moduleSize < 12) {
        return "rounded";
      }
    }
    if ((style === "cross" || style === "spark") && (moduleCount >= 25 || moduleSize < 13)) {
      return "rounded";
    }
    if ((style === "bars-horizontal" || style === "bars-vertical") && (moduleCount >= 29 || moduleSize < 12)) {
      return "rounded";
    }
    if (style === "kite" && (moduleCount >= 29 || moduleSize < 12)) {
      return "diamond";
    }
    if ((style === "diamond" || style === "classy" || style === "classy-rounded") && (moduleCount >= 37 || moduleSize < 9)) {
      return "rounded";
    }
    return style;
  }

  function isDelicateModuleStyle(style) {
    return (
      isTinyMarkerStyle(style) ||
      style === "cross" ||
      style === "spark" ||
      style === "bars-horizontal" ||
      style === "bars-vertical" ||
      style === "kite"
    );
  }

  function shouldForceDenseJoin(style, moduleSize, moduleCount) {
    if (isDelicateModuleStyle(style)) {
      return moduleCount >= 21 || moduleSize < 16;
    }
    if (style === "diamond" || style === "classy" || style === "classy-rounded") {
      return moduleCount >= 29 || moduleSize < 12;
    }
    return false;
  }

  function getEffectiveJoinMode(config) {
    if (!config.moduleJoin || config.moduleJoinMode === "none") {
      return "none";
    }
    if (config.moduleJoinMode === "component") {
      return "hard";
    }
    return config.moduleJoinMode;
  }

  function getScanSafeJoinOverride(style, moduleSize, moduleCount, config, joinOverride, allowForce) {
    var mode = getEffectiveJoinMode(config);
    if (mode === "none") {
      return false;
    }
    if (mode === "hard") {
      return true;
    }
    if (joinOverride === true) {
      return true;
    }
    if (!(allowForce && config.scanSafeMode)) {
      return joinOverride;
    }
    if (shouldForceDenseJoin(style, moduleSize, moduleCount)) {
      return true;
    }
    return joinOverride;
  }

  function getScanSafeConnectorMode(config, moduleSize, moduleCount) {
    var mode = config.moduleConnectorMode;
    if (!config.scanSafeMode || mode === "none") {
      return mode;
    }
    if (moduleCount >= 33 || moduleSize < 10) {
      return "none";
    }
    if ((mode === "diagonal" || mode === "all") && (moduleCount >= 25 || moduleSize < 14)) {
      return "orthogonal";
    }
    return mode;
  }

  function getScanSafeConnectorWidth(config, moduleSize, moduleCount) {
    var width = config.moduleConnectorWidth;
    if (!config.scanSafeMode) {
      return width;
    }
    if (moduleCount >= 33 || moduleSize < 10) {
      return Math.min(width, 0.08);
    }
    if (moduleCount >= 29 || moduleSize < 12) {
      return Math.min(width, 0.1);
    }
    return width;
  }

  function getPaletteColorAt(row, col, moduleCount, modules, config) {
    var palette = config.modulePalette || [];
    if (!palette.length || config.moduleColorMode === "paint") {
      return "";
    }
    if (config.moduleColorMode === "checker") {
      return palette[(row + col) % palette.length];
    }
    if (config.moduleColorMode === "rows") {
      return palette[row % palette.length];
    }
    if (config.moduleColorMode === "columns") {
      return palette[col % palette.length];
    }
    if (config.moduleColorMode === "neighbors") {
      return palette[countOrthogonalNeighbors(modules, row, col) % palette.length];
    }
    if (config.moduleColorMode === "rings") {
      var center = (moduleCount - 1) / 2;
      var distance = Math.sqrt(Math.pow(row - center, 2) + Math.pow(col - center, 2));
      return palette[Math.floor(distance * 0.8) % palette.length];
    }
    return palette[moduleHash(row, col, moduleCount) % palette.length];
  }

  function getModuleColorValue(row, col, moduleCount, modules, config) {
    var paletteColor = getPaletteColorAt(row, col, moduleCount, modules, config);
    if (paletteColor) {
      return paletteColor;
    }
    return colorToCss(samplePaintColor(config.paints.modules, (col + 0.5) / moduleCount, (row + 0.5) / moduleCount));
  }

  function getSafeFunctionColor(config) {
    var candidates = [];
    var best;
    var bestLuma = Infinity;
    var i;
    if (config.modulePalette && config.modulePalette.length) {
      candidates = candidates.concat(config.modulePalette);
    }
    if (config.paints && config.paints.modules && config.paints.modules.stops) {
      for (i = 0; i < config.paints.modules.stops.length; i += 1) {
        candidates.push(config.paints.modules.stops[i].color);
      }
    }
    if (!candidates.length) {
      candidates.push("#000000");
    }
    for (i = 0; i < candidates.length; i += 1) {
      var parsed = parseColorString(candidates[i], { r: 0, g: 0, b: 0, a: 1 });
      var luma = colorLuma(parsed);
      if (luma < bestLuma) {
        bestLuma = luma;
        best = parsed;
      }
    }
    return colorToCss(best || { r: 0, g: 0, b: 0, a: 1 });
  }

  function getFunctionModuleColorValue(row, col, moduleCount, modules, config) {
    var base = parseColorString(
      getPaletteColorAt(row, col, moduleCount, modules, config) ||
        colorToCss(samplePaintColor(config.paints.modules, (col + 0.5) / moduleCount, (row + 0.5) / moduleCount)),
      { r: 0, g: 0, b: 0, a: 1 }
    );
    return colorToCss(scaleColorToMaxLuma(base, Math.min(config.scanSafeMaxLuma, 0.28)));
  }

  function getModuleSvgFill(row, col, moduleCount, modules, config, modulePaintId) {
    var paletteColor = getPaletteColorAt(row, col, moduleCount, modules, config);
    if (paletteColor) {
      return paletteColor;
    }
    return paintRef(modulePaintId, config.paints.modules);
  }

  function getHiddenMarkerStyle(row, col, modules, config) {
    return config.logo.hiddenMarkerStyle === "match"
      ? getModuleStyleAt(row, col, modules, config)
      : config.logo.hiddenMarkerStyle;
  }

  function isTinyMarkerStyle(style) {
    return style === "dots" || style === "node" || style === "ring" || style === "diamond-ring";
  }

  function getHiddenEffectiveStyle(style, moduleSize, moduleCount, config, isLight) {
    if (!config.logo.hiddenAutoFix) {
      return getScanSafeModuleStyle(style, moduleSize, moduleCount, config);
    }
    if (isTinyMarkerStyle(style) && (moduleCount >= 25 || moduleSize < 14)) {
      return getScanSafeModuleStyle(isLight ? "square" : "rounded", moduleSize, moduleCount, config);
    }
    if ((style === "cross" || style === "spark") && (moduleCount >= 29 || moduleSize < 12)) {
      return getScanSafeModuleStyle("rounded", moduleSize, moduleCount, config);
    }
    return getScanSafeModuleStyle(style, moduleSize, moduleCount, config);
  }

  function getHiddenMinimumScale(style, moduleCount, isLight) {
    var minScale = isLight ? 0.16 : 0.24;
    if (style === "dots") {
      minScale = isLight ? 0.28 : 0.42;
    } else if (style === "node") {
      minScale = isLight ? 0.36 : 0.56;
    } else if (style === "ring" || style === "diamond-ring") {
      minScale = isLight ? 0.28 : 0.46;
    } else if (style === "rounded" || style === "classy-rounded" || style === "extra-rounded") {
      minScale = isLight ? 0.18 : 0.3;
    }
    if (moduleCount >= 33) {
      minScale += isLight ? 0.06 : 0.1;
    } else if (moduleCount >= 29) {
      minScale += isLight ? 0.04 : 0.08;
    }
    return clamp(minScale, 0.14, isLight ? 0.5 : 0.76);
  }

  function shouldRenderHiddenLightMarker(style, moduleSize, moduleCount, config) {
    if (!config.logo.hiddenLightModules) {
      return false;
    }
    if (!config.logo.hiddenAutoFix) {
      return true;
    }
    return !(isTinyMarkerStyle(style) && (moduleCount >= 25 || moduleSize < 14));
  }

  function pushGroupedMarkup(map, key, markup) {
    if (!map[key]) {
      map[key] = [];
    }
    map[key].push(markup);
  }

  function getModuleInset(style, moduleSize, config) {
    if (config.moduleJoin) {
      return 0;
    }
    if (style === "square" || isRoundedGridStyle(style)) {
      return 0;
    }
    if (style === "dots") {
      return moduleSize * 0.08;
    }
    if (style === "node") {
      return moduleSize * 0.18;
    }
    if (style === "diamond") {
      return moduleSize * 0.02;
    }
    if (style === "ring" || style === "diamond-ring") {
      return moduleSize * 0.08;
    }
    if (style === "cross" || style === "spark") {
      return moduleSize * 0.06;
    }
    if (style === "bars-horizontal" || style === "bars-vertical") {
      return moduleSize * 0.08;
    }
    if (style === "kite") {
      return moduleSize * 0.04;
    }
    if (style === "classy-rounded") {
      return moduleSize * 0.01;
    }
    return moduleSize * 0.02;
  }

  function styleNeedsJoinBridge(style) {
    return (
      style === "dots" ||
      style === "node" ||
      style === "diamond" ||
      style === "ring" ||
      style === "diamond-ring" ||
      style === "cross" ||
      style === "spark" ||
      style === "kite" ||
      style === "bars-horizontal" ||
      style === "bars-vertical"
    );
  }

  function getJoinBridgeThickness(style, moduleSize, config) {
    var multiplier = config && getEffectiveJoinMode(config) === "hard" ? 1.32 : 1;
    if (style === "node") {
      return moduleSize * 0.34 * multiplier;
    }
    if (style === "ring" || style === "diamond-ring") {
      return moduleSize * 0.26 * multiplier;
    }
    if (style === "dots") {
      return moduleSize * 0.44 * multiplier;
    }
    if (style === "cross" || style === "spark") {
      return moduleSize * 0.22 * multiplier;
    }
    if (style === "bars-horizontal" || style === "bars-vertical") {
      return moduleSize * 0.28 * multiplier;
    }
    return moduleSize * 0.3 * multiplier;
  }

  function getJoinBridgePathData(moduleSize, centerX, centerY, up, right, down, left, thickness) {
    var parts = [];
    var half = thickness / 2;
    var radii = { tl: half, tr: half, br: half, bl: half };
    if (left) {
      parts.push(roundedRectPath(centerX - moduleSize / 2, centerY - half, moduleSize / 2 + half, thickness, radii));
    }
    if (right) {
      parts.push(roundedRectPath(centerX - half, centerY - half, moduleSize / 2 + half, thickness, radii));
    }
    if (up) {
      parts.push(roundedRectPath(centerX - half, centerY - moduleSize / 2, thickness, moduleSize / 2 + half, radii));
    }
    if (down) {
      parts.push(roundedRectPath(centerX - half, centerY - half, thickness, moduleSize / 2 + half, radii));
    }
    return parts.join(" ");
  }

  function drawJoinBridgeCanvas(ctx, moduleSize, centerX, centerY, up, right, down, left, thickness) {
    var half = thickness / 2;
    var radii = { tl: half, tr: half, br: half, bl: half };
    if (left) {
      roundedRectCanvas(ctx, centerX - moduleSize / 2, centerY - half, moduleSize / 2 + half, thickness, radii);
      ctx.fill();
    }
    if (right) {
      roundedRectCanvas(ctx, centerX - half, centerY - half, moduleSize / 2 + half, thickness, radii);
      ctx.fill();
    }
    if (up) {
      roundedRectCanvas(ctx, centerX - half, centerY - moduleSize / 2, thickness, moduleSize / 2 + half, radii);
      ctx.fill();
    }
    if (down) {
      roundedRectCanvas(ctx, centerX - half, centerY - half, thickness, moduleSize / 2 + half, radii);
      ctx.fill();
    }
  }

  function getModuleRadii(style, size, up, right, down, left, config) {
    var hardJoin = config && getEffectiveJoinMode(config) === "hard";
    var large = size * (hardJoin ? 0.24 : 0.5);
    var rounded = size * (hardJoin ? 0.18 : 0.44);
    var medium = size * (hardJoin ? 0.12 : 0.26);
    if (style === "extra-rounded") {
      return {
        tl: !up && !left ? large : 0,
        tr: !up && !right ? large : 0,
        br: !down && !right ? large : 0,
        bl: !down && !left ? large : 0
      };
    }
    if (style === "classy") {
      return {
        tl: !up && !left ? large : 0,
        tr: !up && !right ? size * 0.08 : 0,
        br: !down && !right ? large : 0,
        bl: !down && !left ? size * 0.08 : 0
      };
    }
    if (style === "classy-rounded") {
      return {
        tl: !up && !left ? large : 0,
        tr: !up && !right ? medium : 0,
        br: !down && !right ? large : 0,
        bl: !down && !left ? medium : 0
      };
    }
    return {
      tl: !up && !left ? rounded : 0,
      tr: !up && !right ? rounded : 0,
      br: !down && !right ? rounded : 0,
      bl: !down && !left ? rounded : 0
    };
  }

  function getModuleMetrics(style, row, col, moduleSize, offset, modules, config, scaleFactor, joinOverride) {
    var join = joinOverride == null ? config.moduleJoin : Boolean(joinOverride);
    var localConfig = { moduleJoin: join };
    var inset = getModuleInset(style, moduleSize, localConfig);
    var x = offset + col * moduleSize + inset;
    var y = offset + row * moduleSize + inset;
    var size = moduleSize - inset * 2;
    var scale = scaleFactor == null ? 1 : clamp(scaleFactor, 0.02, 1.4);
    if (scale !== 1) {
      var scaled = size * scale;
      x += (size - scaled) / 2;
      y += (size - scaled) / 2;
      size = scaled;
    }
    return {
      x: x,
      y: y,
      size: size,
      join: join,
      up: getNeighbor(modules, row - 1, col),
      right: getNeighbor(modules, row, col + 1),
      down: getNeighbor(modules, row + 1, col),
      left: getNeighbor(modules, row, col - 1),
      centerX: offset + col * moduleSize + moduleSize / 2,
      centerY: offset + row * moduleSize + moduleSize / 2
    };
  }

  function modulePath(style, row, col, moduleSize, offset, modules, config, scaleFactor, joinOverride) {
    var metrics = getModuleMetrics(style, row, col, moduleSize, offset, modules, config, scaleFactor, joinOverride);
    var x = metrics.x;
    var y = metrics.y;
    var size = metrics.size;
    var up = metrics.up;
    var right = metrics.right;
    var down = metrics.down;
    var left = metrics.left;
    var bridgeData = "";
    if (metrics.join && styleNeedsJoinBridge(style)) {
      bridgeData = getJoinBridgePathData(moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, getJoinBridgeThickness(style, moduleSize, config));
    }
    if (style === "square") {
      return '<rect x="' + formatNumber(x) + '" y="' + formatNumber(y) + '" width="' + formatNumber(size) + '" height="' + formatNumber(size) + '"/>';
    }
    if (style === "dots") {
      return '<circle cx="' + formatNumber(metrics.centerX) + '" cy="' + formatNumber(metrics.centerY) + '" r="' + formatNumber(size * (metrics.join ? 0.53 : 0.38)) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "node") {
      return '<circle cx="' + formatNumber(metrics.centerX) + '" cy="' + formatNumber(metrics.centerY) + '" r="' + formatNumber(size * (metrics.join ? 0.28 : 0.22)) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "diamond") {
      return '<path d="' + diamondPath(x, y, size) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "diamond-ring") {
      return diamondRingPath(x, y, size, metrics.join ? 0.52 : 0.58) + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "ring") {
      return ringPath(x, y, size, metrics.join ? 0.5 : 0.56) + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "cross") {
      return '<path d="' + plusPath(x, y, size, size, size * (metrics.join ? 0.5 : 0.34)) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "spark") {
      return '<path d="' + xPath(x, y, size, size, size * (metrics.join ? 0.36 : 0.24)) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "bars-horizontal") {
      var barHeight = size * (metrics.join ? 0.46 : 0.34);
      var extendLeft = metrics.join && left ? 0 : size * 0.12;
      var extendRight = metrics.join && right ? 0 : size * 0.12;
      return '<path d="' + roundedRectPath(x - extendLeft, y + (size - barHeight) / 2, size + extendLeft + extendRight, barHeight, {
        tl: barHeight / 2,
        tr: barHeight / 2,
        br: barHeight / 2,
        bl: barHeight / 2
      }) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "bars-vertical") {
      var barWidth = size * (metrics.join ? 0.46 : 0.34);
      var extendUp = metrics.join && up ? 0 : size * 0.12;
      var extendDown = metrics.join && down ? 0 : size * 0.12;
      return '<path d="' + roundedRectPath(x + (size - barWidth) / 2, y - extendUp, barWidth, size + extendUp + extendDown, {
        tl: barWidth / 2,
        tr: barWidth / 2,
        br: barWidth / 2,
        bl: barWidth / 2
      }) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    if (style === "kite") {
      return '<path d="' + kitePath(x, y, size, size) + '"/>' + (bridgeData ? '<path d="' + bridgeData + '"/>' : "");
    }
    var grid = roundedGridGeometry(style, row, col, moduleSize, modules, config, scaleFactor);
    if (grid) {
      return '<path d="' + roundedRectPath(grid.x, grid.y, grid.width, grid.height, grid.radii) + '"/>' +
        (grid.rects.length ? '<g data-qrc-joined="1" shape-rendering="crispEdges">' + grid.rects.map(snappedRectMarkup).join("") + '</g>' : '');
    }
    return '<path d="' + roundedRectPath(x, y, size, size, getModuleRadii(style, size, up, right, down, left, config)) + '"/>';
  }

  function eyeFrameShapePath(style, x, y, size, corner) {
    if (style === "square") {
      return roundedRectPath(x, y, size, size, { tl: 0, tr: 0, br: 0, bl: 0 });
    }
    if (style === "circle") {
      return circlePath(x + size / 2, y + size / 2, size / 2);
    }
    if (style === "diamond") {
      return diamondPath(x, y, size);
    }
    if (style === "soft-diamond") {
      return softDiamondPath(x, y, size);
    }
    if (style === "octagon") {
      return octagonPath(x, y, size, 0.22);
    }
    if (style === "hexagon") {
      return hexagonPath(x, y, size);
    }
    if (style === "shield") {
      return shieldPath(x, y, size);
    }
    if (style === "leaf") {
      return leafPath(x, y, size, corner);
    }
    return roundedRectPath(x, y, size, size, {
      tl: style === "extra-rounded" ? size * 0.32 : size * 0.18,
      tr: style === "extra-rounded" ? size * 0.32 : size * 0.18,
      br: style === "extra-rounded" ? size * 0.32 : size * 0.18,
      bl: style === "extra-rounded" ? size * 0.32 : size * 0.18
    });
  }

  function eyeBallShapePath(style, x, y, size) {
    if (style === "square") {
      return roundedRectPath(x, y, size, size, { tl: 0, tr: 0, br: 0, bl: 0 });
    }
    if (style === "rounded") {
      return roundedRectPath(x, y, size, size, {
        tl: size * 0.28,
        tr: size * 0.28,
        br: size * 0.28,
        bl: size * 0.28
      });
    }
    if (style === "diamond") {
      return diamondPath(x, y, size);
    }
    if (style === "hexagon") {
      return hexagonPath(x, y, size);
    }
    if (style === "drop") {
      return dropPath(x, y, size);
    }
    if (style === "cross") {
      return plusPath(x, y, size, size, size * 0.34);
    }
    if (style === "flower") {
      return flowerPath(x, y, size);
    }
    if (style === "star") {
      return starPath(x, y, size, size);
    }
    if (style === "heart") {
      return heartPath(x, y, size, size);
    }
    return circlePath(x + size / 2, y + size / 2, size / 2);
  }

  function finderFramePath(style, box, moduleSize, offset) {
    var x = offset + box.col * moduleSize;
    var y = offset + box.row * moduleSize;
    var outer = 7 * moduleSize;
    var inner = 5 * moduleSize;
    var innerOffset = moduleSize;
    if (style === "orbit") {
      var centerX = x + outer / 2;
      var centerY = y + outer / 2;
      var satelliteRadius = outer * 0.055;
      return (
        '<path fill-rule="evenodd" d="' + circlePath(centerX, centerY, outer / 2) + " " + circlePath(centerX, centerY, inner / 2) + '"/>' +
        '<circle cx="' + formatNumber(x + outer * 0.24) + '" cy="' + formatNumber(y + outer * 0.24) + '" r="' + formatNumber(satelliteRadius) + '"/>' +
        '<circle cx="' + formatNumber(x + outer * 0.76) + '" cy="' + formatNumber(y + outer * 0.24) + '" r="' + formatNumber(satelliteRadius) + '"/>' +
        '<circle cx="' + formatNumber(x + outer * 0.76) + '" cy="' + formatNumber(y + outer * 0.76) + '" r="' + formatNumber(satelliteRadius) + '"/>' +
        '<circle cx="' + formatNumber(x + outer * 0.24) + '" cy="' + formatNumber(y + outer * 0.76) + '" r="' + formatNumber(satelliteRadius) + '"/>'
      );
    }
    var outerPath = eyeFrameShapePath(style, x, y, outer, box.corner);
    var innerPath = eyeFrameShapePath(style, x + innerOffset, y + innerOffset, inner, box.corner);
    return '<path fill-rule="evenodd" d="' + outerPath + " " + innerPath + '"/>';
  }

  function finderBallPath(style, box, moduleSize, offset) {
    var size = 3 * moduleSize;
    var x = offset + (box.col + 2) * moduleSize;
    var y = offset + (box.row + 2) * moduleSize;
    return '<path d="' + eyeBallShapePath(style, x, y, size) + '"/>';
  }

  function moduleCellRectMarkup(row, col, moduleSize, offset) {
    return (
      '<rect x="' + formatNumber(offset + col * moduleSize) +
      '" y="' + formatNumber(offset + row * moduleSize) +
      '" width="' + formatNumber(moduleSize) +
      '" height="' + formatNumber(moduleSize) + '"/>'
    );
  }

  function isHiddenAffectedCell(row, col, moduleSize, offset, logoRect, instance, config) {
    if (!shouldUseHiddenLogoEffect(row, col, moduleSize, offset, logoRect)) {
      return false;
    }
    if (!config.logo.hiddenProtectFunctionModules) {
      return true;
    }
    return !(instance.isFunction && instance.isFunction[row] && instance.isFunction[row][col]);
  }

  function forEachConnector(instance, config, moduleSize, offset, logoRect, callback, connectorMode) {
    var mode = connectorMode || config.moduleConnectorMode;
    var includeOrthogonal =
      mode === "orthogonal" || mode === "all";
    var includeDiagonal =
      mode === "diagonal" || mode === "all";
    var row;
    var col;
    function canUseCell(r, c) {
      return (
        r >= 0 &&
        c >= 0 &&
        r < instance.moduleCount &&
        c < instance.moduleCount &&
        instance.modules[r][c] &&
        !isInsideFinder(r, c, instance.moduleCount) &&
        !(instance.isFunction && instance.isFunction[r] && instance.isFunction[r][c]) &&
        !isHiddenAffectedCell(r, c, moduleSize, offset, logoRect, instance, config)
      );
    }
    if (mode === "none") {
      return;
    }
    for (row = 0; row < instance.moduleCount; row += 1) {
      for (col = 0; col < instance.moduleCount; col += 1) {
        if (!canUseCell(row, col)) {
          continue;
        }
        var startX = offset + (col + 0.5) * moduleSize;
        var startY = offset + (row + 0.5) * moduleSize;
        if (includeOrthogonal) {
          if (canUseCell(row, col + 1)) {
            callback(startX, startY, offset + (col + 1.5) * moduleSize, startY, row, col, row, col + 1, "horizontal");
          }
          if (canUseCell(row + 1, col)) {
            callback(startX, startY, startX, offset + (row + 1.5) * moduleSize, row, col, row + 1, col, "vertical");
          }
        }
        if (includeDiagonal) {
          if (canUseCell(row + 1, col + 1)) {
            callback(startX, startY, offset + (col + 1.5) * moduleSize, offset + (row + 1.5) * moduleSize, row, col, row + 1, col + 1, "diagonal");
          }
          if (canUseCell(row + 1, col - 1)) {
            callback(startX, startY, offset + (col - 0.5) * moduleSize, offset + (row + 1.5) * moduleSize, row, col, row + 1, col - 1, "diagonal");
          }
        }
      }
    }
  }

  function getConnectorBleedPx(config, moduleSize) {
    return config.moduleConnectorBleed > 0 ? Math.max(0.75, moduleSize * config.moduleConnectorBleed) : 0;
  }

  function connectorRect(x1, y1, x2, y2, thickness, bleed, orientation) {
    if (orientation === "horizontal") {
      return {
        x: Math.min(x1, x2) - bleed,
        y: y1 - thickness / 2,
        width: Math.abs(x2 - x1) + bleed * 2,
        height: thickness
      };
    }
    return {
      x: x1 - thickness / 2,
      y: Math.min(y1, y2) - bleed,
      width: thickness,
      height: Math.abs(y2 - y1) + bleed * 2
    };
  }

  function hasEncodeAffectingOverrides(overrides) {
    var keys = ["data", "version", "errorCorrection", "maskPattern"];
    var i;
    if (!overrides || typeof overrides !== "object") {
      return false;
    }
    for (i = 0; i < keys.length; i += 1) {
      if (Object.prototype.hasOwnProperty.call(overrides, keys[i])) {
        return true;
      }
    }
    return false;
  }

  function getRenderTarget(instance, overrides) {
    if (hasEncodeAffectingOverrides(overrides)) {
      return {
        instance: new QRCheese(deepMerge(instance.options, overrides || {})),
        overrides: {}
      };
    }
    return {
      instance: instance,
      overrides: overrides
    };
  }

  function connectorMarkup(x1, y1, x2, y2, moduleSize, config, connectorWidth, orientation) {
    var thickness = moduleSize * connectorWidth;
    var bleed = getConnectorBleedPx(config, moduleSize);
    var rect;
    var radius;
    if (config.moduleConnectorShape === "line" || orientation === "diagonal") {
      return '<line x1="' + formatNumber(x1) + '" y1="' + formatNumber(y1) + '" x2="' + formatNumber(x2) + '" y2="' + formatNumber(y2) + '"/>';
    }
    rect = connectorRect(x1, y1, x2, y2, thickness, bleed, orientation);
    if (config.moduleConnectorShape === "rounded-bridge") {
      radius = thickness / 2;
      return '<path d="' + roundedRectPath(rect.x, rect.y, rect.width, rect.height, { tl: radius, tr: radius, br: radius, bl: radius }) + '"/>';
    }
    return '<rect x="' + formatNumber(rect.x) + '" y="' + formatNumber(rect.y) + '" width="' + formatNumber(rect.width) + '" height="' + formatNumber(rect.height) + '"/>';
  }

  function drawConnectorToCanvas(ctx, x1, y1, x2, y2, moduleSize, config, connectorWidth, orientation) {
    var thickness = moduleSize * connectorWidth;
    var bleed = getConnectorBleedPx(config, moduleSize);
    var rect;
    var radius;
    if (config.moduleConnectorShape === "line" || orientation === "diagonal") {
      ctx.lineWidth = thickness;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      return;
    }
    rect = connectorRect(x1, y1, x2, y2, thickness, bleed, orientation);
    if (config.moduleConnectorShape === "rounded-bridge") {
      radius = thickness / 2;
      roundedRectCanvas(ctx, rect.x, rect.y, rect.width, rect.height, { tl: radius, tr: radius, br: radius, bl: radius });
    } else {
      ctx.beginPath();
      ctx.rect(rect.x, rect.y, rect.width, rect.height);
    }
    ctx.fill();
  }

  function createSvg(instance, overrides) {
    var config = normalizeOptions(deepMerge(instance.options, overrides || {}));
    var moduleCount = instance.moduleCount;
    var metrics = getRenderMetrics(config, moduleCount);
    var totalSize = metrics.totalSize;
    var moduleSize = metrics.moduleSize;
    var offset = metrics.offset;
    var logoRect = getLogoRect(config, moduleSize, totalSize, moduleCount);
    var paintBounds = {
      x: offset,
      y: offset,
      width: moduleCount * moduleSize,
      height: moduleCount * moduleSize
    };
    var defs = [];
    var backdropGroups = [];
    var groups = [];
    var idBase = "qr-" + Math.random().toString(36).slice(2, 10);
    var modulePaintId = idBase + "-modules";
    var eyeFramePaintId = idBase + "-eye-frame";
    var eyeBallPaintId = idBase + "-eye-ball";
    var watermarkFilterId = idBase + "-watermark-filter";
    defs.push(createGradientDef(modulePaintId, config.paints.modules, paintBounds));
    defs.push(createGradientDef(eyeFramePaintId, config.paints.eyeFrame, paintBounds));
    defs.push(createGradientDef(eyeBallPaintId, config.paints.eyeBall, paintBounds));
    if (logoRect && logoRect.mode === "watermark" && (config.logo.watermarkGrayscale || config.logo.watermarkBlur || config.logo.watermarkContrast !== 1)) {
      defs.push(
        '<filter id="' + watermarkFilterId + '" color-interpolation-filters="sRGB">' +
          (config.logo.watermarkBlur ? '<feGaussianBlur stdDeviation="' + formatNumber(config.logo.watermarkBlur) + '" result="blur"/>' : "") +
          '<feColorMatrix ' + (config.logo.watermarkBlur ? 'in="blur" ' : "") + 'type="matrix" values="' +
            (config.logo.watermarkGrayscale
              ? "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0"
              : "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0") +
          '" result="color"/>' +
          '<feComponentTransfer in="color">' +
            '<feFuncR type="linear" slope="' + formatNumber(config.logo.watermarkContrast) + '" intercept="' + formatNumber((1 - config.logo.watermarkContrast) / 2) + '"/>' +
            '<feFuncG type="linear" slope="' + formatNumber(config.logo.watermarkContrast) + '" intercept="' + formatNumber((1 - config.logo.watermarkContrast) / 2) + '"/>' +
            '<feFuncB type="linear" slope="' + formatNumber(config.logo.watermarkContrast) + '" intercept="' + formatNumber((1 - config.logo.watermarkContrast) / 2) + '"/>' +
          "</feComponentTransfer>" +
        "</filter>"
      );
    }

    if (logoRect && logoRect.mode === "underlay") {
      backdropGroups.push(
        '<image x="' + formatNumber(logoRect.x) + '" y="' + formatNumber(logoRect.y) + '" width="' + formatNumber(logoRect.width) + '" height="' + formatNumber(logoRect.height) + '" href="' + escapeXml(config.logo.src) + '" preserveAspectRatio="xMidYMid meet" opacity="' + formatNumber(config.logo.hiddenOpacity) + '"/>' +
        (config.logo.hiddenBackdrop > 0 ? '<rect x="' + formatNumber(logoRect.x) + '" y="' + formatNumber(logoRect.y) + '" width="' + formatNumber(logoRect.width) + '" height="' + formatNumber(logoRect.height) + '" fill="' + escapeXml(config.background) + '" opacity="' + formatNumber(config.logo.hiddenBackdrop) + '"/>' : "")
      );
    }
    if (logoRect && logoRect.mode === "watermark") {
      var watermarkRect = getWatermarkRect(logoRect, config);
      backdropGroups.push(
        '<image x="' + formatNumber(watermarkRect.x) + '" y="' + formatNumber(watermarkRect.y) + '" width="' + formatNumber(watermarkRect.width) + '" height="' + formatNumber(watermarkRect.height) + '" href="' + escapeXml(config.logo.src) + '" preserveAspectRatio="' + svgPreserveAspect(config.logo.watermarkPlacement) + '" opacity="' + formatNumber(config.logo.watermarkOpacity) + '"' + ((config.logo.watermarkGrayscale || config.logo.watermarkBlur || config.logo.watermarkContrast !== 1) ? ' filter="url(#' + watermarkFilterId + ')"' : "") + '/>' +
        (config.logo.watermarkBackdrop > 0 ? '<rect x="' + formatNumber(watermarkRect.x) + '" y="' + formatNumber(watermarkRect.y) + '" width="' + formatNumber(watermarkRect.width) + '" height="' + formatNumber(watermarkRect.height) + '" fill="' + escapeXml(config.background) + '" opacity="' + formatNumber(config.logo.watermarkBackdrop) + '"/>' : "")
      );
    }

    var moduleGroups = {};
    var snappedSquareGroups = {};
    var hiddenDarkGroups = {};
    var hiddenLightParts = [];
    var connectorFillGroups = {};
    var connectorStrokeGroups = {};
    var snappedEdges = shouldSnapSquareModules(config) ? getSnappedGridEdges(totalSize, metrics.totalModules) : null;
    var snappedHandled = snappedEdges ? createMatrix(moduleCount, false) : null;
    var hiddenSurface = logoRect && logoRect.mode === "underlay" ? getHiddenArtworkCache(instance, config, totalSize, logoRect) : null;
    var imageSurface = logoRect && isImageFillMode(logoRect.mode) ? getImageSampleCache(instance, config, totalSize, logoRect.mode, logoRect) : null;
    var connectorMode = getScanSafeConnectorMode(config, moduleSize, moduleCount);
    var connectorWidth = getScanSafeConnectorWidth(config, moduleSize, moduleCount);
    var row;
    var col;
    if (config.strictSvg && logoRect && logoRect.mode === "underlay" && (!hiddenSurface || !hiddenSurface.imageData) && (config.logo.hiddenAutoColor || config.logo.hiddenAutoFix)) {
      throw new Error("strictSvg: underlay SVG requires a canvas pixel cache. Call drawToCanvas() before toSVGString(), or disable strictSvg.");
    }
    if (config.strictSvg && logoRect && isImageFillMode(logoRect.mode) && (!imageSurface || !imageSurface.imageData)) {
      throw new Error("strictSvg: image-fill/resample-image SVG requires a canvas pixel cache. Call drawToCanvas() before toSVGString(), or disable strictSvg.");
    }

    function getSnappedSquareFill(rowIndex, colIndex) {
      var isProtectedFunction;
      var fill;
      var localStyle;
      var localJoin;
      if (!snappedEdges || isInsideFinder(rowIndex, colIndex, moduleCount)) {
        return null;
      }
      if (shouldSkipForLogo(rowIndex, colIndex, moduleSize, offset, logoRect)) {
        return null;
      }
      isProtectedFunction =
        instance.isFunction &&
        instance.isFunction[rowIndex] &&
        instance.isFunction[rowIndex][colIndex] &&
        (
          !logoRect ||
          (logoRect.mode === "underlay" && config.logo.hiddenProtectFunctionModules) ||
          (isImageFillMode(logoRect.mode) && imageModeProtectsFunctionModules(config)) ||
          (!isImageFillMode(logoRect.mode) && logoRect.mode !== "underlay")
        );
      if (isProtectedFunction) {
        return instance.modules[rowIndex][colIndex]
          ? getFunctionModuleColorValue(rowIndex, colIndex, moduleCount, instance.modules, config)
          : null;
      }
      if (shouldUseHiddenLogoEffect(rowIndex, colIndex, moduleSize, offset, logoRect)) {
        return null;
      }
      if (!instance.modules[rowIndex][colIndex]) {
        return null;
      }
      localStyle = getScanSafeModuleStyle(getModuleStyleAt(rowIndex, colIndex, instance.modules, config), moduleSize, moduleCount, config);
      localJoin = getScanSafeJoinOverride(localStyle, moduleSize, moduleCount, config, void 0, true);
      if (!isSolidGridCell(localStyle, rowIndex, colIndex, instance.modules, config)) {
        return null;
      }
      fill = getModuleSvgFill(rowIndex, colIndex, moduleCount, instance.modules, config, modulePaintId);
      if (logoRect && isImageFillMode(logoRect.mode)) {
        fill = getImageFillColorValue(rowIndex, colIndex, moduleCount, instance.modules, config, imageSurface, moduleSize, offset);
      }
      return fill;
    }

    if (snappedEdges) {
      for (row = 0; row < moduleCount; row += 1) {
        col = 0;
        while (col < moduleCount) {
          var snappedFill = getSnappedSquareFill(row, col);
          if (!snappedFill) {
            col += 1;
            continue;
          }
          var startCol = col;
          var endCol = col;
          col += 1;
          while (col < moduleCount && getSnappedSquareFill(row, col) === snappedFill) {
            endCol = col;
            col += 1;
          }
          var x0 = snappedEdges[config.margin + startCol];
          var y0 = snappedEdges[config.margin + row];
          var x1 = snappedEdges[config.margin + endCol + 1];
          var y1 = snappedEdges[config.margin + row + 1];
          pushGroupedMarkup(snappedSquareGroups, snappedFill, snappedRectMarkup({
            x: x0,
            y: y0,
            width: Math.max(0, x1 - x0),
            height: Math.max(0, y1 - y0)
          }));
          for (var handledCol = startCol; handledCol <= endCol; handledCol += 1) {
            snappedHandled[row][handledCol] = true;
          }
        }
      }
    }

    for (row = 0; row < moduleCount; row += 1) {
      for (col = 0; col < moduleCount; col += 1) {
        if (snappedHandled && snappedHandled[row][col]) {
          continue;
        }
        if (isInsideFinder(row, col, moduleCount)) {
          continue;
        }
        if (shouldSkipForLogo(row, col, moduleSize, offset, logoRect)) {
          continue;
        }
        if (
          instance.isFunction &&
          instance.isFunction[row] &&
          instance.isFunction[row][col] &&
          (
            !logoRect ||
            (logoRect.mode === "underlay" && config.logo.hiddenProtectFunctionModules) ||
            (isImageFillMode(logoRect.mode) && imageModeProtectsFunctionModules(config)) ||
            (!isImageFillMode(logoRect.mode) && logoRect.mode !== "underlay")
          )
        ) {
          if (instance.modules[row][col]) {
            pushGroupedMarkup(
              moduleGroups,
              getFunctionModuleColorValue(row, col, moduleCount, instance.modules, config),
              modulePath("square", row, col, moduleSize, offset, instance.modules, config, 1, false)
            );
          }
          continue;
        }
        var fillValue = getModuleSvgFill(row, col, moduleCount, instance.modules, config, modulePaintId);
        var style = getScanSafeModuleStyle(getModuleStyleAt(row, col, instance.modules, config), moduleSize, moduleCount, config);
        var joinOverride = getScanSafeJoinOverride(style, moduleSize, moduleCount, config, void 0, true);
        if (logoRect && isImageFillMode(logoRect.mode) && instance.modules[row][col]) {
          fillValue = getImageFillColorValue(row, col, moduleCount, instance.modules, config, imageSurface, moduleSize, offset);
        }
        if (shouldUseHiddenLogoEffect(row, col, moduleSize, offset, logoRect)) {
          var hiddenBaseStyle = getHiddenMarkerStyle(row, col, instance.modules, config);
          if (instance.modules[row][col]) {
            var hiddenStyle = getHiddenEffectiveStyle(hiddenBaseStyle, moduleSize, moduleCount, config, false);
            var hiddenDarkFill = getHiddenMarkerColorValue(
              row,
              col,
              moduleCount,
              instance.modules,
              config,
              hiddenSurface,
              moduleSize,
              offset,
              true
            );
            var hiddenDarkScale = hiddenSurface
              ? getHiddenAutoScale(
                  hiddenSurface.imageData,
                  hiddenSurface.width,
                  row,
                  col,
                  moduleSize,
                  offset,
                  parseColorString(hiddenDarkFill, { r: 15, g: 23, b: 42, a: 1 }),
                  config,
                  true
                )
              : getHiddenFallbackScale(config, true);
            hiddenDarkScale = Math.max(hiddenDarkScale, getHiddenMinimumScale(hiddenStyle, moduleCount, false));
            var hiddenDarkJoin = getScanSafeJoinOverride(hiddenStyle, moduleSize, moduleCount, config, config.logo.hiddenKeepJoin, config.logo.hiddenAutoFix);
            pushGroupedMarkup(
              hiddenDarkGroups,
              config.logo.hiddenAutoColor ? hiddenDarkFill : fillValue,
              modulePath(
                hiddenStyle,
                row,
                col,
                moduleSize,
                offset,
                instance.modules,
                config,
                hiddenDarkScale,
                hiddenDarkJoin
              )
            );
          } else if (shouldRenderHiddenLightMarker(hiddenBaseStyle, moduleSize, moduleCount, config)) {
            var hiddenLightStyle = getHiddenEffectiveStyle(hiddenBaseStyle, moduleSize, moduleCount, config, true);
            var hiddenLightFill = getHiddenMarkerColorValue(
              row,
              col,
              moduleCount,
              instance.modules,
              config,
              hiddenSurface,
              moduleSize,
              offset,
              false
            );
            var hiddenLightScale = hiddenSurface
              ? getHiddenAutoScale(
                  hiddenSurface.imageData,
                  hiddenSurface.width,
                  row,
                  col,
                  moduleSize,
                  offset,
                  parseColorString(hiddenLightFill, { r: 255, g: 255, b: 255, a: 1 }),
                  config,
                  false
                )
              : getHiddenFallbackScale(config, false);
            hiddenLightScale = Math.max(hiddenLightScale, getHiddenMinimumScale(hiddenLightStyle, moduleCount, true));
            var hiddenLightJoin = getScanSafeJoinOverride(hiddenLightStyle, moduleSize, moduleCount, config, false, config.logo.hiddenAutoFix);
            hiddenLightParts.push(
              '<g fill="' +
                escapeXml(config.logo.hiddenAutoColor ? hiddenLightFill : config.logo.hiddenLightColor) +
                '">' +
                modulePath(
                  hiddenLightStyle,
                  row,
                  col,
                  moduleSize,
                  offset,
                  instance.modules,
                  config,
                  hiddenLightScale,
                  hiddenLightJoin
                ) +
              "</g>"
            );
          }
          continue;
        }
        if (!instance.modules[row][col]) {
          if (logoRect && logoRect.mode === "resample-image" && config.logo.resampleLightModules) {
            pushGroupedMarkup(
              moduleGroups,
              getImageFillColorValue(row, col, moduleCount, instance.modules, config, imageSurface, moduleSize, offset),
              moduleCellRectMarkup(row, col, moduleSize, offset)
            );
          }
          continue;
        }
        pushGroupedMarkup(moduleGroups, fillValue, modulePath(style, row, col, moduleSize, offset, instance.modules, config, 1, joinOverride));
      }
    }

    function emitFillGroups(map) {
      Object.keys(map).forEach(function (fill) {
        groups.push('<g fill="' + escapeXml(fill) + '">' + map[fill].join("") + "</g>");
      });
    }

    function emitSnappedSquareGroups(map) {
      Object.keys(map).forEach(function (fill) {
        groups.push(
          '<g fill="' + escapeXml(fill) + '" shape-rendering="crispEdges">' +
            map[fill].join("") +
          "</g>"
        );
      });
    }

    function emitStrokeGroups(map) {
      Object.keys(map).forEach(function (stroke) {
        groups.push(
          '<g fill="none" stroke="' + escapeXml(stroke) + '" stroke-width="' + formatNumber(moduleSize * connectorWidth) + '" stroke-linecap="round" opacity="' + formatNumber(config.moduleConnectorOpacity) + '">' +
            map[stroke].join("") +
          "</g>"
        );
      });
    }

    function emitConnectorFillGroups(map) {
      Object.keys(map).forEach(function (fill) {
        groups.push('<g fill="' + escapeXml(fill) + '" opacity="' + formatNumber(config.moduleConnectorOpacity) + '">' + map[fill].join("") + "</g>");
      });
    }

    forEachConnector(instance, config, moduleSize, offset, logoRect, function (x1, y1, x2, y2, rowIndex, colIndex, targetRow, targetCol, orientation) {
      var stroke = getModuleColorValue(rowIndex, colIndex, moduleCount, instance.modules, config);
      if (logoRect && isImageFillMode(logoRect.mode)) {
        stroke = getImageFillColorValue(rowIndex, colIndex, moduleCount, instance.modules, config, imageSurface, moduleSize, offset);
      }
      if (config.moduleConnectorShape === "line" || orientation === "diagonal") {
        pushGroupedMarkup(connectorStrokeGroups, stroke, connectorMarkup(x1, y1, x2, y2, moduleSize, config, connectorWidth, orientation));
      } else {
        pushGroupedMarkup(connectorFillGroups, stroke, connectorMarkup(x1, y1, x2, y2, moduleSize, config, connectorWidth, orientation));
      }
    }, connectorMode);
    emitConnectorFillGroups(connectorFillGroups);
    emitStrokeGroups(connectorStrokeGroups);
    emitSnappedSquareGroups(snappedSquareGroups);
    emitFillGroups(moduleGroups);
    if (hiddenLightParts.length) {
      groups.push('<g>' + hiddenLightParts.join("") + "</g>");
    }
    emitFillGroups(hiddenDarkGroups);

    var finderBoxes = getFinderBoxes(moduleCount);
    var eyeFrameParts = [];
    var eyeBallParts = [];
    finderBoxes.forEach(function (box) {
      eyeFrameParts.push(finderFramePath(config.eyeFrameStyle, box, moduleSize, offset));
      eyeBallParts.push(finderBallPath(config.eyeBallStyle, box, moduleSize, offset));
    });
    groups.push('<g fill="' + paintRef(eyeFramePaintId, config.paints.eyeFrame) + '">' + eyeFrameParts.join("") + "</g>");
    groups.push('<g fill="' + paintRef(eyeBallPaintId, config.paints.eyeBall) + '">' + eyeBallParts.join("") + "</g>");

    if (logoRect && logoRect.mode === "center") {
      var clipId = idBase + "-logo-clip";
      defs.push('<clipPath id="' + clipId + '"><path d="' + roundedRectPath(
        logoRect.imageX,
        logoRect.imageY,
        logoRect.size,
        logoRect.size,
        {
          tl: logoRect.size * config.logo.radius,
          tr: logoRect.size * config.logo.radius,
          br: logoRect.size * config.logo.radius,
          bl: logoRect.size * config.logo.radius
        }
      ) + '"/></clipPath>');
      groups.push(
        '<g>' +
          '<path fill="' + escapeXml(config.logo.background) + '" d="' + roundedRectPath(
            logoRect.paddedX,
            logoRect.paddedY,
            logoRect.paddedSize,
            logoRect.paddedSize,
            {
              tl: logoRect.radius,
              tr: logoRect.radius,
              br: logoRect.radius,
              bl: logoRect.radius
            }
          ) + '"/>' +
          '<image x="' + formatNumber(logoRect.imageX) + '" y="' + formatNumber(logoRect.imageY) + '" width="' + formatNumber(logoRect.size) + '" height="' + formatNumber(logoRect.size) + '" href="' + escapeXml(config.logo.src) + '" clip-path="url(#' + clipId + ')" preserveAspectRatio="xMidYMid meet"/>' +
        "</g>"
      );
    }

    return [
      '<svg xmlns="http://www.w3.org/2000/svg" width="', formatNumber(totalSize),
      '" height="', formatNumber(totalSize),
      '" viewBox="0 0 ', formatNumber(totalSize), " ", formatNumber(totalSize), '" role="img" aria-label="Custom QR code"',
      config.renderQuality === "crisp" ? ' shape-rendering="crispEdges"' : "",
      ">",
      "<defs>", defs.join(""), "</defs>",
      (logoRect && logoRect.mode === "underlay" && (!hiddenSurface || !hiddenSurface.imageData) && (config.logo.hiddenAutoColor || config.logo.hiddenAutoFix) ? "<!-- QRCheese warning: underlay SVG is using conservative fallback colors because no usable canvas pixel cache is available. Prefer toSVGStringAsync() for image-based SVG. -->" : ""),
      (logoRect && isImageFillMode(logoRect.mode) && (!imageSurface || !imageSurface.imageData) ? "<!-- QRCheese warning: image-based SVG is using fallback sampled colors because no usable canvas pixel cache is available. Prefer toSVGStringAsync(). -->" : ""),
      '<rect width="100%" height="100%" fill="', escapeXml(config.background), '"/>',
      backdropGroups.join(""),
      groups.join(""),
      "</svg>"
    ].join("");
  }

  function addCanvasPaintStops(gradient, stops) {
    stops.forEach(function (stop) {
      gradient.addColorStop(stop.offset, stop.color);
    });
  }

  function createCanvasPaint(ctx, paint, bounds) {
    if (paint.type === "solid") {
      return paint.color;
    }
    if (paint.type === "radial") {
      var radial = radialPaintCoords(paint, bounds);
      var radialGradient = ctx.createRadialGradient(
        radial.fx,
        radial.fy,
        radial.fr,
        radial.cx,
        radial.cy,
        radial.r
      );
      addCanvasPaintStops(radialGradient, paint.stops);
      return radialGradient;
    }
    var coords = getPaintCoords(paint.angle || 0);
    var gradient = ctx.createLinearGradient(
      bounds.x + coords.x1 * bounds.width,
      bounds.y + coords.y1 * bounds.height,
      bounds.x + coords.x2 * bounds.width,
      bounds.y + coords.y2 * bounds.height
    );
    addCanvasPaintStops(gradient, paint.stops);
    return gradient;
  }

  function roundedRectCanvas(ctx, x, y, width, height, radii) {
    var tl = clamp(radii.tl || 0, 0, Math.min(width, height) / 2);
    var tr = clamp(radii.tr || 0, 0, Math.min(width, height) / 2);
    var br = clamp(radii.br || 0, 0, Math.min(width, height) / 2);
    var bl = clamp(radii.bl || 0, 0, Math.min(width, height) / 2);
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + width - tr, y);
    if (tr) {
      ctx.quadraticCurveTo(x + width, y, x + width, y + tr);
    }
    ctx.lineTo(x + width, y + height - br);
    if (br) {
      ctx.quadraticCurveTo(x + width, y + height, x + width - br, y + height);
    }
    ctx.lineTo(x + bl, y + height);
    if (bl) {
      ctx.quadraticCurveTo(x, y + height, x, y + height - bl);
    }
    ctx.lineTo(x, y + tl);
    if (tl) {
      ctx.quadraticCurveTo(x, y, x + tl, y);
    }
    ctx.closePath();
  }

  function diamondCanvas(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x + size / 2, y);
    ctx.lineTo(x + size, y + size / 2);
    ctx.lineTo(x + size / 2, y + size);
    ctx.lineTo(x, y + size / 2);
    ctx.closePath();
  }

  function polygonCanvas(ctx, points) {
    var i;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (i = 1; i < points.length; i += 1) {
      ctx.lineTo(points[i][0], points[i][1]);
    }
    ctx.closePath();
  }

  function octagonCanvas(ctx, x, y, size, insetRatio) {
    var inset = size * insetRatio;
    polygonCanvas(ctx, [
      [x + inset, y],
      [x + size - inset, y],
      [x + size, y + inset],
      [x + size, y + size - inset],
      [x + size - inset, y + size],
      [x + inset, y + size],
      [x, y + size - inset],
      [x, y + inset]
    ]);
  }

  function hexagonCanvas(ctx, x, y, size) {
    polygonCanvas(ctx, [
      [x + size * 0.25, y],
      [x + size * 0.75, y],
      [x + size, y + size * 0.5],
      [x + size * 0.75, y + size],
      [x + size * 0.25, y + size],
      [x, y + size * 0.5]
    ]);
  }

  function softDiamondCanvas(ctx, x, y, size) {
    var inset = size * 0.18;
    polygonCanvas(ctx, [
      [x + size * 0.5, y],
      [x + size - inset, y + inset],
      [x + size, y + size * 0.5],
      [x + size - inset, y + size - inset],
      [x + size * 0.5, y + size],
      [x + inset, y + size - inset],
      [x, y + size * 0.5],
      [x + inset, y + inset]
    ]);
  }

  function shieldCanvas(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x + size * 0.18, y + size * 0.1);
    ctx.quadraticCurveTo(x + size * 0.5, y - size * 0.02, x + size * 0.82, y + size * 0.1);
    ctx.lineTo(x + size * 0.88, y + size * 0.46);
    ctx.quadraticCurveTo(x + size * 0.86, y + size * 0.78, x + size * 0.5, y + size);
    ctx.quadraticCurveTo(x + size * 0.14, y + size * 0.78, x + size * 0.12, y + size * 0.46);
    ctx.closePath();
  }

  function circleCanvas(ctx, cx, cy, r) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
  }

  function starCanvas(ctx, x, y, width, height) {
    var cx = x + width / 2;
    var cy = y + height / 2;
    var outer = Math.min(width, height) * 0.5;
    var inner = outer * 0.48;
    var i;
    ctx.beginPath();
    for (i = 0; i < 10; i += 1) {
      var angle = -Math.PI / 2 + i * Math.PI / 5;
      var radius = i % 2 === 0 ? outer : inner;
      var px = cx + Math.cos(angle) * radius;
      var py = cy + Math.sin(angle) * radius;
      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
  }

  function heartCanvas(ctx, x, y, width, height) {
    var cx = x + width / 2;
    ctx.beginPath();
    ctx.moveTo(cx, y + height * 0.92);
    ctx.bezierCurveTo(x + width * 1.02, y + height * 0.68, x + width * 0.92, y + height * 0.16, cx, y + height * 0.34);
    ctx.bezierCurveTo(x + width * 0.08, y + height * 0.16, x - width * 0.02, y + height * 0.68, cx, y + height * 0.92);
    ctx.closePath();
  }

  function ringCanvas(ctx, x, y, size, innerRatio) {
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    ctx.moveTo(x + size / 2 + size * innerRatio / 2, y + size / 2);
    ctx.arc(x + size / 2, y + size / 2, size * innerRatio / 2, 0, Math.PI * 2, true);
    ctx.closePath();
  }

  function plusCanvas(ctx, x, y, width, height, thickness) {
    polygonCanvas(ctx, [
      [x + width / 2 - thickness / 2, y],
      [x + width / 2 + thickness / 2, y],
      [x + width / 2 + thickness / 2, y + height / 2 - thickness / 2],
      [x + width, y + height / 2 - thickness / 2],
      [x + width, y + height / 2 + thickness / 2],
      [x + width / 2 + thickness / 2, y + height / 2 + thickness / 2],
      [x + width / 2 + thickness / 2, y + height],
      [x + width / 2 - thickness / 2, y + height],
      [x + width / 2 - thickness / 2, y + height / 2 + thickness / 2],
      [x, y + height / 2 + thickness / 2],
      [x, y + height / 2 - thickness / 2],
      [x + width / 2 - thickness / 2, y + height / 2 - thickness / 2]
    ]);
  }

  function xCanvas(ctx, x, y, width, height, thickness) {
    polygonCanvas(ctx, [
      [x + thickness / 2, y],
      [x + width / 2, y + height / 2 - thickness / 2],
      [x + width - thickness / 2, y],
      [x + width, y + thickness / 2],
      [x + width / 2 + thickness / 2, y + height / 2],
      [x + width, y + height - thickness / 2],
      [x + width - thickness / 2, y + height],
      [x + width / 2, y + height / 2 + thickness / 2],
      [x + thickness / 2, y + height],
      [x, y + height - thickness / 2],
      [x + width / 2 - thickness / 2, y + height / 2],
      [x, y + thickness / 2]
    ]);
  }

  function kiteCanvas(ctx, x, y, width, height) {
    polygonCanvas(ctx, [
      [x + width * 0.5, y],
      [x + width, y + height * 0.35],
      [x + width * 0.62, y + height],
      [x, y + height * 0.62]
    ]);
  }

  function dropCanvas(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x + size * 0.5, y);
    ctx.bezierCurveTo(x + size * 0.88, y + size * 0.18, x + size, y + size * 0.44, x + size * 0.5, y + size);
    ctx.bezierCurveTo(x, y + size * 0.44, x + size * 0.12, y + size * 0.18, x + size * 0.5, y);
    ctx.closePath();
  }

  function flowerCanvas(ctx, x, y, size) {
    var cx = x + size / 2;
    var cy = y + size / 2;
    var petal = size * 0.24;
    ctx.beginPath();
    ctx.arc(cx, y + petal + size * 0.04, petal, 0, Math.PI * 2);
    ctx.arc(x + size - petal - size * 0.04, cy, petal, 0, Math.PI * 2);
    ctx.arc(cx, y + size - petal - size * 0.04, petal, 0, Math.PI * 2);
    ctx.arc(x + petal + size * 0.04, cy, petal, 0, Math.PI * 2);
    ctx.arc(cx, cy, size * 0.2, 0, Math.PI * 2);
    ctx.closePath();
  }

  function leafCanvas(ctx, x, y, size, corner) {
    var base = size * 0.16;
    var accent = size * 0.38;
    var radii = { tl: base, tr: base, br: base, bl: base };
    radii[corner] = accent;
    roundedRectCanvas(ctx, x, y, size, size, radii);
  }

  function diamondRingCanvas(ctx, x, y, size, innerRatio) {
    var inset = size * (1 - innerRatio) / 2;
    ctx.beginPath();
    diamondCanvas(ctx, x, y, size);
    diamondCanvas(ctx, x + inset, y + inset, size - inset * 2);
    ctx.closePath();
  }

  function eyeFrameCanvasPath(ctx, style, x, y, size, corner) {
    if (style === "circle") {
      circleCanvas(ctx, x + size / 2, y + size / 2, size / 2);
      return;
    }
    if (style === "diamond") {
      diamondCanvas(ctx, x, y, size);
      return;
    }
    if (style === "soft-diamond") {
      softDiamondCanvas(ctx, x, y, size);
      return;
    }
    if (style === "octagon") {
      octagonCanvas(ctx, x, y, size, 0.22);
      return;
    }
    if (style === "hexagon") {
      hexagonCanvas(ctx, x, y, size);
      return;
    }
    if (style === "shield") {
      shieldCanvas(ctx, x, y, size);
      return;
    }
    if (style === "leaf") {
      leafCanvas(ctx, x, y, size, corner);
      return;
    }
    roundedRectCanvas(ctx, x, y, size, size, {
      tl: style === "extra-rounded" ? size * 0.32 : style === "rounded" ? size * 0.18 : 0,
      tr: style === "extra-rounded" ? size * 0.32 : style === "rounded" ? size * 0.18 : 0,
      br: style === "extra-rounded" ? size * 0.32 : style === "rounded" ? size * 0.18 : 0,
      bl: style === "extra-rounded" ? size * 0.32 : style === "rounded" ? size * 0.18 : 0
    });
  }

  function eyeBallCanvasPath(ctx, style, x, y, size) {
    if (style === "square") {
      roundedRectCanvas(ctx, x, y, size, size, { tl: 0, tr: 0, br: 0, bl: 0 });
      return;
    }
    if (style === "rounded") {
      roundedRectCanvas(ctx, x, y, size, size, {
        tl: size * 0.28,
        tr: size * 0.28,
        br: size * 0.28,
        bl: size * 0.28
      });
      return;
    }
    if (style === "diamond") {
      diamondCanvas(ctx, x, y, size);
      return;
    }
    if (style === "hexagon") {
      hexagonCanvas(ctx, x, y, size);
      return;
    }
    if (style === "drop") {
      dropCanvas(ctx, x, y, size);
      return;
    }
    if (style === "cross") {
      plusCanvas(ctx, x, y, size, size, size * 0.34);
      return;
    }
    if (style === "flower") {
      flowerCanvas(ctx, x, y, size);
      return;
    }
    if (style === "star") {
      starCanvas(ctx, x, y, size, size);
      return;
    }
    if (style === "heart") {
      heartCanvas(ctx, x, y, size, size);
      return;
    }
    circleCanvas(ctx, x + size / 2, y + size / 2, size / 2);
  }

  function drawModuleToCanvas(ctx, style, row, col, moduleSize, offset, modules, config, scaleFactor, joinOverride) {
    var metrics = getModuleMetrics(style, row, col, moduleSize, offset, modules, config, scaleFactor, joinOverride);
    var x = metrics.x;
    var y = metrics.y;
    var size = metrics.size;
    var up = metrics.up;
    var right = metrics.right;
    var down = metrics.down;
    var left = metrics.left;
    var bridgeThickness = metrics.join && styleNeedsJoinBridge(style) ? getJoinBridgeThickness(style, moduleSize, config) : 0;
    if (style === "square") {
      ctx.fillRect(x, y, size, size);
      return;
    }
    if (style === "dots") {
      circleCanvas(
        ctx,
        metrics.centerX,
        metrics.centerY,
        size * (metrics.join ? 0.53 : 0.38)
      );
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "node") {
      circleCanvas(ctx, metrics.centerX, metrics.centerY, size * (metrics.join ? 0.28 : 0.22));
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "diamond") {
      diamondCanvas(ctx, x, y, size);
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "diamond-ring") {
      diamondRingCanvas(ctx, x, y, size, metrics.join ? 0.52 : 0.58);
      ctx.fill("evenodd");
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "ring") {
      ringCanvas(ctx, x, y, size, metrics.join ? 0.5 : 0.56);
      ctx.fill("evenodd");
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "cross") {
      plusCanvas(ctx, x, y, size, size, size * (metrics.join ? 0.5 : 0.34));
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "spark") {
      xCanvas(ctx, x, y, size, size, size * (metrics.join ? 0.36 : 0.24));
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "bars-horizontal") {
      var barHeight = size * (metrics.join ? 0.46 : 0.34);
      var extendLeft = metrics.join && left ? 0 : size * 0.12;
      var extendRight = metrics.join && right ? 0 : size * 0.12;
      roundedRectCanvas(ctx, x - extendLeft, y + (size - barHeight) / 2, size + extendLeft + extendRight, barHeight, {
        tl: barHeight / 2,
        tr: barHeight / 2,
        br: barHeight / 2,
        bl: barHeight / 2
      });
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "bars-vertical") {
      var barWidth = size * (metrics.join ? 0.46 : 0.34);
      var extendUp = metrics.join && up ? 0 : size * 0.12;
      var extendDown = metrics.join && down ? 0 : size * 0.12;
      roundedRectCanvas(ctx, x + (size - barWidth) / 2, y - extendUp, barWidth, size + extendUp + extendDown, {
        tl: barWidth / 2,
        tr: barWidth / 2,
        br: barWidth / 2,
        bl: barWidth / 2
      });
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    if (style === "kite") {
      kiteCanvas(ctx, x, y, size, size);
      ctx.fill();
      if (bridgeThickness) {
        drawJoinBridgeCanvas(ctx, moduleSize, metrics.centerX, metrics.centerY, up, right, down, left, bridgeThickness);
      }
      return;
    }
    var grid = roundedGridGeometry(style, row, col, moduleSize, modules, config, scaleFactor);
    if (grid) {
      roundedRectCanvas(ctx, grid.x, grid.y, grid.width, grid.height, grid.radii);
      ctx.fill();
      grid.rects.forEach(function (rect) { ctx.fillRect(rect.x, rect.y, rect.width, rect.height); });
    } else {
      roundedRectCanvas(ctx, x, y, size, size, getModuleRadii(style, size, up, right, down, left, config));
      ctx.fill();
    }
  }

  function drawFinderFrame(ctx, style, box, moduleSize, offset, fillStyle, background) {
    var x = offset + box.col * moduleSize;
    var y = offset + box.row * moduleSize;
    var outer = 7 * moduleSize;
    var inner = 5 * moduleSize;
    var innerOffset = moduleSize;
    ctx.fillStyle = fillStyle;
    if (style === "orbit") {
      circleCanvas(ctx, x + outer / 2, y + outer / 2, outer / 2);
      ctx.fill();
      ctx.fillStyle = background;
      circleCanvas(ctx, x + outer / 2, y + outer / 2, inner / 2);
      ctx.fill();
      ctx.fillStyle = fillStyle;
      circleCanvas(ctx, x + outer * 0.24, y + outer * 0.24, outer * 0.055);
      circleCanvas(ctx, x + outer * 0.76, y + outer * 0.24, outer * 0.055);
      circleCanvas(ctx, x + outer * 0.76, y + outer * 0.76, outer * 0.055);
      circleCanvas(ctx, x + outer * 0.24, y + outer * 0.76, outer * 0.055);
      ctx.fill();
      return;
    }
    eyeFrameCanvasPath(ctx, style, x, y, outer, box.corner);
    ctx.fill();
    ctx.fillStyle = background;
    eyeFrameCanvasPath(ctx, style, x + innerOffset, y + innerOffset, inner, box.corner);
    ctx.fill();
    ctx.fillStyle = fillStyle;
  }

  function drawFinderBall(ctx, style, box, moduleSize, offset) {
    var size = 3 * moduleSize;
    var x = offset + (box.col + 2) * moduleSize;
    var y = offset + (box.row + 2) * moduleSize;
    eyeBallCanvasPath(ctx, style, x, y, size);
    ctx.fill();
  }

  function isDataLikeUrl(src) {
    return /^data:|^blob:/i.test(String(src || ""));
  }

  function loadImage(src, crossOrigin) {
    return new Promise(function (resolve, reject) {
      var image = new Image();
      if (crossOrigin && !isDataLikeUrl(src)) {
        image.crossOrigin = crossOrigin;
      }
      image.onload = function () {
        resolve(image);
      };
      image.onerror = function () {
        reject(new Error("Unable to load image resource."));
      };
      image.src = src;
    });
  }

  function drawFittedImage(ctx, image, rect, opacity) {
    var fit = fitImageRect(rect, image.width || rect.width, image.height || rect.height);
    ctx.save();
    ctx.globalAlpha = opacity == null ? 1 : opacity;
    ctx.drawImage(image, fit.x, fit.y, fit.width, fit.height);
    ctx.restore();
    return fit;
  }

  async function buildHiddenLogoSurface(instance, totalSize, config, logoRect) {
    var image = await loadImage(config.logo.src, config.logo.crossOrigin);
    var backdropCanvas = global.document.createElement("canvas");
    var backdropCtx = backdropCanvas.getContext("2d");
    backdropCanvas.width = totalSize;
    backdropCanvas.height = totalSize;
    backdropCtx.fillStyle = config.background;
    backdropCtx.fillRect(0, 0, totalSize, totalSize);
    drawFittedImage(backdropCtx, image, {
      x: logoRect.x,
      y: logoRect.y,
      width: logoRect.width,
      height: logoRect.height
    }, config.logo.hiddenOpacity);
    if (config.logo.hiddenBackdrop > 0) {
      backdropCtx.save();
      backdropCtx.globalAlpha = config.logo.hiddenBackdrop;
      backdropCtx.fillStyle = config.background;
      backdropCtx.fillRect(logoRect.x, logoRect.y, logoRect.width, logoRect.height);
      backdropCtx.restore();
    }
    var imageData = null;
    var samplingError = "";
    try {
      imageData = backdropCtx.getImageData(0, 0, totalSize, totalSize).data;
    } catch (error) {
      samplingError = error && error.message ? error.message : "Canvas image sampling failed.";
    }
    var surface = {
      canvas: backdropCanvas,
      width: totalSize,
      imageData: imageData,
      samplingError: samplingError
    };
    if (instance) {
      instance._hiddenArtworkCache = {
        src: config.logo.src,
        size: totalSize,
        opacity: config.logo.hiddenOpacity,
        backdrop: config.logo.hiddenBackdrop,
        background: config.background,
        crossOrigin: config.logo.crossOrigin,
        rectKey: rectCacheKey(logoRect),
        width: surface.width,
        imageData: surface.imageData,
        samplingError: samplingError
      };
    }
    return surface;
  }

  async function buildImageSampleSurface(instance, totalSize, config, logoRect) {
    var image = await loadImage(config.logo.src, config.logo.crossOrigin);
    var canvas = global.document.createElement("canvas");
    var ctx = canvas.getContext("2d");
    var placement = config.logo.mode === "resample-image" ? config.logo.resampleMode : config.logo.imageFillMode;
    var fit;
    canvas.width = totalSize;
    canvas.height = totalSize;
    ctx.fillStyle = config.background;
    ctx.fillRect(0, 0, totalSize, totalSize);
    if ("imageSmoothingEnabled" in ctx) {
      ctx.imageSmoothingEnabled = config.logo.mode === "resample-image"
        ? !config.logo.resamplePixelated
        : placement !== "stretch";
    }
    fit = fitImageRectMode({
      x: logoRect.symbolX,
      y: logoRect.symbolY,
      width: logoRect.symbolSize,
      height: logoRect.symbolSize
    }, image.width || logoRect.symbolSize, image.height || logoRect.symbolSize, placement);
    ctx.drawImage(image, fit.x, fit.y, fit.width, fit.height);
    var imageData = null;
    var samplingError = "";
    try {
      imageData = ctx.getImageData(0, 0, totalSize, totalSize).data;
    } catch (error) {
      samplingError = error && error.message ? error.message : "Canvas image sampling failed.";
    }
    var surface = {
      canvas: canvas,
      width: totalSize,
      imageData: imageData,
      samplingError: samplingError
    };
    if (instance) {
      instance._imageSampleCache = {
        src: config.logo.src,
        size: totalSize,
        mode: config.logo.mode,
        fitMode: placement,
        crossOrigin: config.logo.crossOrigin,
        rectKey: rectCacheKey(logoRect),
        background: config.background,
        width: surface.width,
        imageData: surface.imageData,
        samplingError: samplingError
      };
    }
    return surface;
  }

  async function prepareSvgImageCache(instance, overrides) {
    var config = normalizeOptions(deepMerge(instance.options, overrides || {}));
    var metrics = getRenderMetrics(config, instance.moduleCount);
    var logoRect = getLogoRect(config, metrics.moduleSize, metrics.totalSize, instance.moduleCount);
    instance._lastImageLoadError = "";
    if (!logoRect || !config.logo.src) {
      return;
    }
    if (logoRect.mode === "underlay") {
      var hiddenSurface = await buildHiddenLogoSurface(instance, metrics.totalSize, config, logoRect);
      if (config.strictSvg && (config.logo.hiddenAutoColor || config.logo.hiddenAutoFix) && (!hiddenSurface || !hiddenSurface.imageData)) {
        throw new Error("strictSvg: underlay SVG image sampling failed. Check logo.crossOrigin/CORS or use a same-origin/data URL image.");
      }
      return;
    }
    if (isImageFillMode(logoRect.mode)) {
      var imageSurface = await buildImageSampleSurface(instance, metrics.totalSize, config, logoRect);
      if (config.strictSvg && (!imageSurface || !imageSurface.imageData)) {
        throw new Error("strictSvg: image-based SVG sampling failed. Check logo.crossOrigin/CORS or use a same-origin/data URL image.");
      }
      return;
    }
    try {
      await loadImage(config.logo.src, config.logo.crossOrigin);
    } catch (error) {
      instance._lastImageLoadError = error && error.message ? error.message : "Unable to load image resource.";
      if (config.strictSvg) {
        throw error;
      }
    }
  }

  async function createSvgAsync(instance, overrides) {
    await prepareSvgImageCache(instance, overrides);
    return createSvg(instance, overrides);
  }

  async function drawToCanvas(instance, canvas, overrides) {
    var config = normalizeOptions(deepMerge(instance.options, overrides || {}));
    var metrics = getRenderMetrics(config, instance.moduleCount);
    var totalSize = metrics.totalSize;
    var moduleSize = metrics.moduleSize;
    var offset = metrics.offset;
    var logoRect = getLogoRect(config, moduleSize, totalSize, instance.moduleCount);
    var paintBounds = {
      x: offset,
      y: offset,
      width: instance.moduleCount * moduleSize,
      height: instance.moduleCount * moduleSize
    };
    var ctx = canvas.getContext("2d");
    canvas.width = totalSize;
    canvas.height = totalSize;
    if ("imageSmoothingEnabled" in ctx) {
      ctx.imageSmoothingEnabled = config.renderQuality !== "crisp";
    }
    ctx.clearRect(0, 0, totalSize, totalSize);
    ctx.fillStyle = config.background;
    ctx.fillRect(0, 0, totalSize, totalSize);
    var modulePaintFill = createCanvasPaint(ctx, config.paints.modules, paintBounds);
    var hiddenSurface = null;
    var imageSurface = null;
    var connectorMode = getScanSafeConnectorMode(config, moduleSize, instance.moduleCount);
    var connectorWidth = getScanSafeConnectorWidth(config, moduleSize, instance.moduleCount);
    var snappedEdges = shouldSnapSquareModules(config) ? getSnappedGridEdges(totalSize, metrics.totalModules) : null;
    var snappedHandled = snappedEdges ? createMatrix(instance.moduleCount, false) : null;
    var row;
    var col;
    if (logoRect && logoRect.mode === "underlay") {
      hiddenSurface = await buildHiddenLogoSurface(instance, totalSize, config, logoRect);
      ctx.drawImage(hiddenSurface.canvas, 0, 0);
    }
    if (logoRect && logoRect.mode === "watermark") {
      var watermarkImage = await loadImage(config.logo.src, config.logo.crossOrigin);
      var watermarkRect = getWatermarkRect(logoRect, config);
      var watermarkFit = fitImageRectMode(watermarkRect, watermarkImage.width || watermarkRect.width, watermarkImage.height || watermarkRect.height, config.logo.watermarkPlacement);
      ctx.save();
      if ("filter" in ctx) {
        ctx.filter =
          (config.logo.watermarkGrayscale ? "grayscale(1) " : "") +
          (config.logo.watermarkBlur ? "blur(" + formatNumber(config.logo.watermarkBlur) + "px) " : "") +
          "contrast(" + formatNumber(config.logo.watermarkContrast) + ")";
      }
      ctx.globalAlpha = config.logo.watermarkOpacity;
      ctx.drawImage(watermarkImage, watermarkFit.x, watermarkFit.y, watermarkFit.width, watermarkFit.height);
      ctx.restore();
      if (config.logo.watermarkBackdrop > 0) {
        ctx.save();
        ctx.globalAlpha = config.logo.watermarkBackdrop;
        ctx.fillStyle = config.background;
        ctx.fillRect(watermarkRect.x, watermarkRect.y, watermarkRect.width, watermarkRect.height);
        ctx.restore();
      }
    }
    if (logoRect && isImageFillMode(logoRect.mode)) {
      imageSurface = await buildImageSampleSurface(instance, totalSize, config, logoRect);
    }
    if ("imageSmoothingEnabled" in ctx) {
      ctx.imageSmoothingEnabled = config.renderQuality !== "crisp";
    }

    forEachConnector(instance, config, moduleSize, offset, logoRect, function (x1, y1, x2, y2, rowIndex, colIndex, targetRow, targetCol, orientation) {
      var connectorColor = getModuleColorValue(rowIndex, colIndex, instance.moduleCount, instance.modules, config);
      if (logoRect && isImageFillMode(logoRect.mode)) {
        connectorColor = getImageFillColorValue(rowIndex, colIndex, instance.moduleCount, instance.modules, config, imageSurface, moduleSize, offset);
      }
      ctx.globalAlpha = config.moduleConnectorOpacity;
      if (config.moduleConnectorShape === "line" || orientation === "diagonal") {
        ctx.strokeStyle = connectorColor;
      } else {
        ctx.fillStyle = connectorColor;
      }
      drawConnectorToCanvas(ctx, x1, y1, x2, y2, moduleSize, config, connectorWidth, orientation);
      ctx.globalAlpha = 1;
    }, connectorMode);

    function getCanvasSnappedSquareFill(rowIndex, colIndex) {
      var isProtectedFunction;
      var localStyle;
      var localJoin;
      var fill;
      if (!snappedEdges || isInsideFinder(rowIndex, colIndex, instance.moduleCount)) {
        return null;
      }
      if (shouldSkipForLogo(rowIndex, colIndex, moduleSize, offset, logoRect)) {
        return null;
      }
      isProtectedFunction =
        instance.isFunction &&
        instance.isFunction[rowIndex] &&
        instance.isFunction[rowIndex][colIndex] &&
        (
          !logoRect ||
          (logoRect.mode === "underlay" && config.logo.hiddenProtectFunctionModules) ||
          (isImageFillMode(logoRect.mode) && imageModeProtectsFunctionModules(config)) ||
          (!isImageFillMode(logoRect.mode) && logoRect.mode !== "underlay")
        );
      if (isProtectedFunction) {
        return instance.modules[rowIndex][colIndex]
          ? getFunctionModuleColorValue(rowIndex, colIndex, instance.moduleCount, instance.modules, config)
          : null;
      }
      if (logoRect && logoRect.mode === "underlay" && shouldUseHiddenLogoEffect(rowIndex, colIndex, moduleSize, offset, logoRect)) {
        return null;
      }
      if (!instance.modules[rowIndex][colIndex]) {
        return null;
      }
      localStyle = getScanSafeModuleStyle(getModuleStyleAt(rowIndex, colIndex, instance.modules, config), moduleSize, instance.moduleCount, config);
      localJoin = getScanSafeJoinOverride(localStyle, moduleSize, instance.moduleCount, config, void 0, true);
      if (!isSolidGridCell(localStyle, rowIndex, colIndex, instance.modules, config)) {
        return null;
      }
      fill = getModuleColorValue(rowIndex, colIndex, instance.moduleCount, instance.modules, config);
      if (logoRect && isImageFillMode(logoRect.mode)) {
        fill = getImageFillColorValue(rowIndex, colIndex, instance.moduleCount, instance.modules, config, imageSurface, moduleSize, offset);
      }
      return config.moduleColorMode === "paint" && !(logoRect && isImageFillMode(logoRect.mode)) ? modulePaintFill : fill;
    }

    if (snappedEdges) {
      for (row = 0; row < instance.moduleCount; row += 1) {
        col = 0;
        while (col < instance.moduleCount) {
          var snappedFill = getCanvasSnappedSquareFill(row, col);
          if (!snappedFill) {
            col += 1;
            continue;
          }
          var startCol = col;
          var endCol = col;
          col += 1;
          while (col < instance.moduleCount && getCanvasSnappedSquareFill(row, col) === snappedFill) {
            endCol = col;
            col += 1;
          }
          var x0 = snappedEdges[config.margin + startCol];
          var y0 = snappedEdges[config.margin + row];
          var x1 = snappedEdges[config.margin + endCol + 1];
          var y1 = snappedEdges[config.margin + row + 1];
          ctx.fillStyle = snappedFill;
          ctx.fillRect(x0, y0, Math.max(0, x1 - x0), Math.max(0, y1 - y0));
          for (var handledCol = startCol; handledCol <= endCol; handledCol += 1) {
            snappedHandled[row][handledCol] = true;
          }
        }
      }
    }

    for (row = 0; row < instance.moduleCount; row += 1) {
      for (col = 0; col < instance.moduleCount; col += 1) {
        if (snappedHandled && snappedHandled[row][col]) {
          continue;
        }
        if (isInsideFinder(row, col, instance.moduleCount)) {
          continue;
        }
        if (shouldSkipForLogo(row, col, moduleSize, offset, logoRect)) {
          continue;
        }
        if (
          instance.isFunction &&
          instance.isFunction[row] &&
          instance.isFunction[row][col] &&
          (
            !logoRect ||
            (logoRect.mode === "underlay" && config.logo.hiddenProtectFunctionModules) ||
            (isImageFillMode(logoRect.mode) && imageModeProtectsFunctionModules(config)) ||
            (!isImageFillMode(logoRect.mode) && logoRect.mode !== "underlay")
          )
        ) {
          if (instance.modules[row][col]) {
            ctx.fillStyle = getFunctionModuleColorValue(row, col, instance.moduleCount, instance.modules, config);
            drawModuleToCanvas(ctx, "square", row, col, moduleSize, offset, instance.modules, config, 1, false);
          }
          continue;
        }
        var moduleStyle = getScanSafeModuleStyle(getModuleStyleAt(row, col, instance.modules, config), moduleSize, instance.moduleCount, config);
        var moduleJoinOverride = getScanSafeJoinOverride(moduleStyle, moduleSize, instance.moduleCount, config, void 0, true);
        var moduleColor = getModuleColorValue(row, col, instance.moduleCount, instance.modules, config);
        if (logoRect && logoRect.mode === "underlay" && shouldUseHiddenLogoEffect(row, col, moduleSize, offset, logoRect)) {
          var hiddenBaseStyle = getHiddenMarkerStyle(row, col, instance.modules, config);
          if (instance.modules[row][col]) {
            var hiddenStyle = getHiddenEffectiveStyle(hiddenBaseStyle, moduleSize, instance.moduleCount, config, false);
            var hiddenDarkFill = getHiddenMarkerColorValue(
              row,
              col,
              instance.moduleCount,
              instance.modules,
              config,
              hiddenSurface,
              moduleSize,
              offset,
              true
            );
            var hiddenDarkScale = getHiddenAutoScale(
              hiddenSurface && hiddenSurface.imageData,
              hiddenSurface ? hiddenSurface.width : totalSize,
              row,
              col,
              moduleSize,
              offset,
              parseColorString(config.logo.hiddenAutoColor ? hiddenDarkFill : moduleColor, { r: 15, g: 23, b: 42, a: 1 }),
              config,
              true
            );
            hiddenDarkScale = Math.max(hiddenDarkScale, getHiddenMinimumScale(hiddenStyle, instance.moduleCount, false));
            var hiddenDarkJoinOverride = getScanSafeJoinOverride(hiddenStyle, moduleSize, instance.moduleCount, config, config.logo.hiddenKeepJoin, config.logo.hiddenAutoFix);
            ctx.fillStyle = config.logo.hiddenAutoColor ? hiddenDarkFill : moduleColor;
            drawModuleToCanvas(
              ctx,
              hiddenStyle,
              row,
              col,
              moduleSize,
              offset,
              instance.modules,
              config,
              hiddenDarkScale,
              hiddenDarkJoinOverride
            );
          } else if (shouldRenderHiddenLightMarker(hiddenBaseStyle, moduleSize, instance.moduleCount, config)) {
            var hiddenLightStyle = getHiddenEffectiveStyle(hiddenBaseStyle, moduleSize, instance.moduleCount, config, true);
            var hiddenLightFill = getHiddenMarkerColorValue(
              row,
              col,
              instance.moduleCount,
              instance.modules,
              config,
              hiddenSurface,
              moduleSize,
              offset,
              false
            );
            var hiddenLightScale = getHiddenAutoScale(
              hiddenSurface && hiddenSurface.imageData,
              hiddenSurface ? hiddenSurface.width : totalSize,
              row,
              col,
              moduleSize,
              offset,
              parseColorString(config.logo.hiddenAutoColor ? hiddenLightFill : config.logo.hiddenLightColor, { r: 255, g: 255, b: 255, a: 1 }),
              config,
              false
            );
            hiddenLightScale = Math.max(hiddenLightScale, getHiddenMinimumScale(hiddenLightStyle, instance.moduleCount, true));
            var hiddenLightJoinOverride = getScanSafeJoinOverride(hiddenLightStyle, moduleSize, instance.moduleCount, config, false, config.logo.hiddenAutoFix);
            ctx.fillStyle = config.logo.hiddenAutoColor ? hiddenLightFill : config.logo.hiddenLightColor;
            drawModuleToCanvas(
              ctx,
              hiddenLightStyle,
              row,
              col,
              moduleSize,
              offset,
              instance.modules,
              config,
              hiddenLightScale,
              hiddenLightJoinOverride
            );
          }
          continue;
        }
        if (!instance.modules[row][col]) {
          if (logoRect && logoRect.mode === "resample-image" && config.logo.resampleLightModules) {
            ctx.fillStyle = getImageFillColorValue(row, col, instance.moduleCount, instance.modules, config, imageSurface, moduleSize, offset);
            ctx.fillRect(offset + col * moduleSize, offset + row * moduleSize, moduleSize, moduleSize);
          }
          continue;
        }
        if (logoRect && isImageFillMode(logoRect.mode)) {
          moduleColor = getImageFillColorValue(row, col, instance.moduleCount, instance.modules, config, imageSurface, moduleSize, offset);
        }
        ctx.fillStyle = config.moduleColorMode === "paint" && !(logoRect && isImageFillMode(logoRect.mode)) ? modulePaintFill : moduleColor;
        drawModuleToCanvas(ctx, moduleStyle, row, col, moduleSize, offset, instance.modules, config, 1, moduleJoinOverride);
      }
    }

    var finderBoxes = getFinderBoxes(instance.moduleCount);
    var frameFill = createCanvasPaint(ctx, config.paints.eyeFrame, paintBounds);
    var ballFill = createCanvasPaint(ctx, config.paints.eyeBall, paintBounds);
    finderBoxes.forEach(function (box) {
      drawFinderFrame(ctx, config.eyeFrameStyle, box, moduleSize, offset, frameFill, config.background);
    });
    ctx.fillStyle = ballFill;
    finderBoxes.forEach(function (box) {
      drawFinderBall(ctx, config.eyeBallStyle, box, moduleSize, offset);
    });

    if (logoRect && logoRect.mode === "center") {
      ctx.fillStyle = config.logo.background;
      roundedRectCanvas(ctx, logoRect.paddedX, logoRect.paddedY, logoRect.paddedSize, logoRect.paddedSize, {
        tl: logoRect.radius,
        tr: logoRect.radius,
        br: logoRect.radius,
        bl: logoRect.radius
      });
      ctx.fill();
      var image = await loadImage(config.logo.src, config.logo.crossOrigin);
      ctx.save();
      roundedRectCanvas(ctx, logoRect.imageX, logoRect.imageY, logoRect.size, logoRect.size, {
        tl: logoRect.size * config.logo.radius,
        tr: logoRect.size * config.logo.radius,
        br: logoRect.size * config.logo.radius,
        bl: logoRect.size * config.logo.radius
      });
      ctx.clip();
      ctx.drawImage(image, logoRect.imageX, logoRect.imageY, logoRect.size, logoRect.size);
      ctx.restore();
    }
    return canvas;
  }

  function getDarkRatio(modules) {
    var dark = 0;
    var total = modules.length * modules.length;
    var row;
    var col;
    for (row = 0; row < modules.length; row += 1) {
      for (col = 0; col < modules.length; col += 1) {
        if (modules[row][col]) {
          dark += 1;
        }
      }
    }
    return dark / Math.max(total, 1);
  }

  function estimateRisk(warnings, moduleSize, hasImageMode) {
    var score = warnings.length;
    if (moduleSize < 7) {
      score += 2;
    } else if (moduleSize < 10) {
      score += 1;
    }
    if (hasImageMode) {
      score += 1;
    }
    if (score >= 5) {
      return "high";
    }
    if (score >= 2) {
      return "medium";
    }
    return "low";
  }

  function analyzeCenterLogo(instance, config, metrics, logoRect) {
    var analysis = {
      coverage: 0,
      skippedDarkModules: 0,
      skippedDarkRatio: 0,
      overlapsFunctionPattern: false,
      risk: "none"
    };
    var row;
    var col;
    var darkTotal = 0;
    var skippedDark = 0;
    if (!logoRect || logoRect.mode !== "center") {
      return analysis;
    }
    analysis.coverage = (logoRect.paddedSize * logoRect.paddedSize) / Math.max(metrics.symbolRect.width * metrics.symbolRect.height, 1);
    for (row = 0; row < instance.moduleCount; row += 1) {
      for (col = 0; col < instance.moduleCount; col += 1) {
        if (instance.modules[row][col]) {
          darkTotal += 1;
        }
        if (shouldSkipForLogo(row, col, metrics.moduleSize, metrics.offset, logoRect)) {
          if (instance.modules[row][col]) {
            skippedDark += 1;
          }
          if (instance.isFunction && instance.isFunction[row] && instance.isFunction[row][col]) {
            analysis.overlapsFunctionPattern = true;
          }
        }
      }
    }
    analysis.skippedDarkModules = skippedDark;
    analysis.skippedDarkRatio = skippedDark / Math.max(darkTotal, 1);
    if (analysis.overlapsFunctionPattern || analysis.coverage > 0.14 || analysis.skippedDarkRatio > 0.18) {
      analysis.risk = "high";
    } else if (analysis.coverage > 0.09 || analysis.skippedDarkRatio > 0.1) {
      analysis.risk = "medium";
    } else {
      analysis.risk = "low";
    }
    return analysis;
  }

  function getImageSamplingDiagnostics(instance, config, totalSize, logoRect) {
    var diagnostics = {
      required: false,
      status: "not-required",
      error: "",
      crossOrigin: config.logo.crossOrigin
    };
    var cache;
    if (!logoRect || !config.logo.src) {
      return diagnostics;
    }
    if (logoRect.mode === "underlay") {
      diagnostics.required = Boolean(config.logo.hiddenAutoColor || config.logo.hiddenAutoFix);
      cache = getHiddenArtworkCache(instance, config, totalSize, logoRect);
    } else if (isImageFillMode(logoRect.mode)) {
      diagnostics.required = true;
      cache = getImageSampleCache(instance, config, totalSize, logoRect.mode, logoRect);
    } else {
      diagnostics.status = instance._lastImageLoadError ? "load-error" : "embedded-only";
      diagnostics.error = instance._lastImageLoadError || "";
      return diagnostics;
    }
    if (!cache) {
      diagnostics.status = diagnostics.required ? "missing-cache" : "not-required";
      return diagnostics;
    }
    if (cache.imageData) {
      diagnostics.status = "ready";
      return diagnostics;
    }
    diagnostics.status = "sampling-failed";
    diagnostics.error = cache.samplingError || "Canvas pixel sampling failed, commonly because the image tainted the canvas.";
    return diagnostics;
  }

  function buildScanReport(instance, overrides) {
    var config = normalizeOptions(deepMerge(instance.options, overrides || {}));
    var metrics = getRenderMetrics(config, instance.moduleCount);
    var logoRect = getLogoRect(config, metrics.moduleSize, metrics.totalSize, instance.moduleCount);
    var connectorModeEffective = getScanSafeConnectorMode(config, metrics.moduleSize, instance.moduleCount);
    var connectorWidthEffective = getScanSafeConnectorWidth(config, metrics.moduleSize, instance.moduleCount);
    var moduleStyleEffective = getScanSafeModuleStyle(config.moduleStyle, metrics.moduleSize, instance.moduleCount, config);
    var joinModeEffective = getEffectiveJoinMode(config);
    var centerLogoAnalysis = analyzeCenterLogo(instance, config, metrics, logoRect);
    var samplingDiagnostics = getImageSamplingDiagnostics(instance, config, metrics.totalSize, logoRect);
    var warnings = [];
    var logoCoverage = logoRect && logoRect.symbolSize ? (logoRect.width * logoRect.height) / (logoRect.symbolSize * logoRect.symbolSize) : 0;
    var contrast = colorContrast(samplePaintColor(config.paints.modules, 0.5, 0.5), parseColorString(config.background, { r: 255, g: 255, b: 255, a: 1 }));
    var hasUnderlay = Boolean(logoRect && logoRect.mode === "underlay");
    var hasWatermark = Boolean(logoRect && logoRect.mode === "watermark");
    var hasImageFill = Boolean(logoRect && logoRect.mode === "image-fill");
    var hasResampleImage = Boolean(logoRect && logoRect.mode === "resample-image");
    if (metrics.moduleSize < 8) {
      warnings.push("Module size is below 8px; scanning may be fragile on low-density screens or print.");
    }
    if (config.margin < 4) {
      warnings.push("Quiet zone is below the recommended 4 modules.");
    }
    if (config.errorCorrection !== "H" && logoRect) {
      warnings.push("Image/logo modes are safer with errorCorrection: \"H\".");
    }
    if (moduleStyleEffective !== config.moduleStyle) {
      warnings.push("scanSafeMode promoted moduleStyle from " + config.moduleStyle + " to " + moduleStyleEffective + ".");
    }
    if (connectorModeEffective !== config.moduleConnectorMode) {
      warnings.push("scanSafeMode downshifted connector mode from " + config.moduleConnectorMode + " to " + connectorModeEffective + ".");
    }
    if (connectorWidthEffective !== config.moduleConnectorWidth && config.moduleConnectorMode !== "none") {
      warnings.push("scanSafeMode reduced connector width for dense output.");
    }
    if (config.moduleJoinMode === "component" && joinModeEffective === "hard") {
      warnings.push("moduleJoinMode: \"component\" currently falls back to the hard join renderer; true connected-component paths are not implemented yet.");
    }
    if (contrast < 0.35) {
      warnings.push("Estimated module/background contrast is low.");
    }
    if (config.moduleStyle === "square" && config.renderQuality !== "crisp" && !config.pixelPerfect && !shouldSnapSquareModules(config)) {
      warnings.push("Square modules are rendered on fractional pixels; enable renderQuality='crisp' or snapSquareModules to avoid anti-alias seams.");
    }
    if (logoRect && logoRect.mode === "center") {
      if (centerLogoAnalysis.risk === "high") {
        warnings.push("Center logo coverage is high or overlaps protected structures; reduce logo.size/padding or keep errorCorrection: \"H\".");
      } else if (centerLogoAnalysis.risk === "medium") {
        warnings.push("Center logo is moderately large; use errorCorrection: \"H\" and test with real scanners.");
      }
      if (config.errorCorrection !== "H") {
        warnings.push("Center logo is safest with errorCorrection: \"H\".");
      }
    }
    if (hasUnderlay && logoCoverage > 0.7) {
      warnings.push("Underlay coverage is high; hidden markers need strong contrast and sufficient scale.");
    }
    if (hasUnderlay && !config.logo.hiddenProtectFunctionModules) {
      warnings.push("Function module protection is disabled for underlay mode.");
    }
    if (hasImageFill && !config.logo.imageFillProtectFunctionModules) {
      warnings.push("Function module protection is disabled for image-fill mode.");
    }
    if (hasResampleImage && !config.logo.resampleProtectFunctionModules) {
      warnings.push("Function module protection is disabled for resample-image mode.");
    }
    if ((hasImageFill || hasResampleImage) && config.logo.imageFillMaxColors > 180 && config.logo.imageFillColorStep < 12) {
      warnings.push("Image-fill color reduction is loose; SVG may be larger and sampled colors may look noisy.");
    }
    if (samplingDiagnostics.status === "missing-cache") {
      warnings.push("Sync SVG output for image-based modes is conservative until drawToCanvas() or toSVGStringAsync() creates a pixel cache.");
    }
    if (samplingDiagnostics.status === "sampling-failed") {
      warnings.push("Image sampling failed, likely due to CORS/tainted canvas. Use data URLs, same-origin images, or logo.crossOrigin with proper server headers.");
    }
    if (samplingDiagnostics.status === "load-error") {
      warnings.push("Image loading failed for the configured logo/artwork source.");
    }
    return {
      version: instance.version,
      dataMode: instance.dataMode,
      moduleCount: instance.moduleCount,
      moduleSize: metrics.moduleSize,
      actualSize: metrics.actualSize,
      requestedSize: metrics.requestedSize,
      errorCorrection: instance.errorCorrection,
      maskPattern: instance.maskPattern,
      darkRatio: getDarkRatio(instance.modules),
      quietZone: config.margin,
      hiddenCoverage: hasUnderlay ? logoCoverage : 0,
      underlayCoverage: hasUnderlay ? logoCoverage : 0,
      watermarkCoverage: hasWatermark ? logoCoverage : 0,
      hasLogo: Boolean(config.logo.src),
      logoModeRequested: config.logo.requestedMode,
      logoModeEffective: config.logo.mode,
      hasUnderlay: hasUnderlay,
      hasWatermark: hasWatermark,
      hasImageFill: hasImageFill,
      hasResampleImage: hasResampleImage,
      centerLogoCoverage: logoRect && logoRect.mode === "center" ? centerLogoAnalysis.coverage : 0,
      centerLogoSkippedDarkModules: centerLogoAnalysis.skippedDarkModules,
      centerLogoSkippedDarkRatio: centerLogoAnalysis.skippedDarkRatio,
      centerLogoRisk: centerLogoAnalysis.risk,
      centerLogoOverlapsFunctionPattern: centerLogoAnalysis.overlapsFunctionPattern,
      connectorModeRequested: config.moduleConnectorMode,
      connectorModeEffective: connectorModeEffective,
      connectorShape: config.moduleConnectorShape,
      connectorBleed: config.moduleConnectorBleed,
      moduleJoinRequested: config.moduleJoin,
      moduleJoinModeRequested: config.moduleJoinMode,
      moduleJoinModeEffective: joinModeEffective,
      moduleStyleRequested: config.moduleStyle,
      moduleStyleEffective: moduleStyleEffective,
      imageSamplingRequired: samplingDiagnostics.required,
      imageSamplingStatus: samplingDiagnostics.status,
      imageSamplingError: samplingDiagnostics.error,
      crossOrigin: samplingDiagnostics.crossOrigin,
      imageFillFunctionModulesProtected: config.logo.imageFillProtectFunctionModules,
      resampleFunctionModulesProtected: config.logo.resampleProtectFunctionModules,
      imageFillMaxColors: config.logo.imageFillMaxColors,
      imageFillColorStep: config.logo.imageFillColorStep,
      resampleLightModules: config.logo.resampleLightModules,
      resamplePixelated: config.logo.resamplePixelated,
      pixelPerfect: config.pixelPerfect,
      renderQuality: config.renderQuality,
      snapSquareModules: config.snapSquareModules,
      estimatedContrast: contrast,
      // A severe single defect must not be labelled low-risk merely because
      // the aggregate warning count is small. This remains an estimate.
      estimatedRisk: contrast < 0.35 || centerLogoAnalysis.risk === "high" || metrics.moduleSize < 2 ? "high" : estimateRisk(warnings, metrics.moduleSize, hasUnderlay || hasWatermark || hasImageFill || hasResampleImage),
      warnings: warnings
    };
  }

  function QRCheese(options) {
    this.update(options || {});
  }

  QRCheese.prototype.update = function update(options) {
    this.options = normalizeOptions(options);
    var result = makeQRCode(this.options.data, this.options);
    this.version = result.version;
    this.errorCorrection = result.errorCorrection;
    this.maskPattern = result.maskPattern;
    this.moduleCount = result.moduleCount;
    this.modules = result.modules;
    this.isFunction = result.isFunction;
    this.dataMode = result.dataMode;
    this.dataCodewords = result.dataCodewords;
    return this;
  };

  QRCheese.prototype.getInfo = function getInfo() {
    return {
      version: this.version,
      errorCorrection: this.errorCorrection,
      maskPattern: this.maskPattern,
      moduleCount: this.moduleCount,
      dataMode: this.dataMode,
      dataCodewords: this.dataCodewords
    };
  };

  QRCheese.prototype.getScanReport = function getScanReport(overrides) {
    var target = getRenderTarget(this, overrides);
    return buildScanReport(target.instance, target.overrides);
  };

  QRCheese.prototype.scanReport = function scanReport(overrides) {
    return this.getScanReport(overrides);
  };

  QRCheese.prototype.toSVGString = function toSVGString(overrides) {
    var target = getRenderTarget(this, overrides);
    return createSvg(target.instance, target.overrides);
  };

  QRCheese.prototype.toSVGStringAsync = function toSVGStringAsync(overrides) {
    var target = getRenderTarget(this, overrides);
    return createSvgAsync(target.instance, target.overrides);
  };

  QRCheese.prototype.toSVGDataURL = function toSVGDataURL(overrides) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(this.toSVGString(overrides));
  };

  QRCheese.prototype.toSVGDataURLAsync = async function toSVGDataURLAsync(overrides) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(await this.toSVGStringAsync(overrides));
  };

  QRCheese.prototype.drawToCanvas = function instanceDrawToCanvas(canvas, overrides) {
    var target = getRenderTarget(this, overrides);
    return drawToCanvas(target.instance, canvas, target.overrides);
  };

  QRCheese.prototype.toPNGBlob = async function toPNGBlob(overrides) {
    if (!global.document || typeof global.document.createElement !== "function") {
      throw new Error("toPNGBlob() requires a browser document or a provided canvas-capable environment.");
    }
    var canvas = global.document.createElement("canvas");
    await this.drawToCanvas(canvas, overrides);
    return new Promise(function (resolve, reject) {
      try {
        canvas.toBlob(function (blob) {
          if (!blob) {
            reject(new Error("Unable to create PNG blob. The canvas may be tainted by a cross-origin image."));
            return;
          }
          resolve(blob);
        }, "image/png");
      } catch (error) {
        reject(new Error("Unable to create PNG blob. The canvas may be tainted by a cross-origin image: " + (error && error.message ? error.message : error)));
      }
    });
  };

  initGaloisFields();

  QRCheese.create = function create(options) {
    return new QRCheese(options);
  };
  QRCheese.presets = {
    safe: function safe() {
      return {
        errorCorrection: "H",
        margin: 4,
        moduleStyle: "rounded",
        moduleJoin: true,
        moduleJoinMode: "soft",
        moduleConnectorMode: "none",
        scanSafeMode: true,
        paints: {
          modules: { type: "solid", color: "#0f172a" },
          eyeFrame: { type: "solid", color: "#0f172a" },
          eyeBall: { type: "solid", color: "#0f172a" }
        },
        background: "#ffffff"
      };
    },
    printSafe: function printSafe() {
      return deepMerge(QRCheese.presets.safe(), {
        pixelPerfect: true,
        renderQuality: "crisp",
        snapSquareModules: true,
        margin: 4,
        moduleStyle: "square",
        moduleJoin: false,
        moduleConnectorMode: "none",
        eyeFrameStyle: "square",
        eyeBallStyle: "square",
        scanSafeMode: false,
        paints: {
          modules: { type: "solid", color: "#000000" },
          eyeFrame: { type: "solid", color: "#000000" },
          eyeBall: { type: "solid", color: "#000000" }
        },
        background: "#ffffff"
      });
    },
    centerLogo: function centerLogo(src) {
      return deepMerge(QRCheese.presets.safe(), {
        logo: {
          src: src || "",
          mode: "center",
          size: 0.2,
          padding: 0.05,
          radius: 0.24,
          background: "#ffffff"
        }
      });
    },
    underlay: function underlay(src) {
      return deepMerge(QRCheese.presets.safe(), {
        moduleStyle: "rounded",
        moduleJoin: true,
        logo: {
          src: src || "",
          mode: "underlay",
          underlaySize: 0.68,
          underlayPointScale: 0.48,
          underlayOpacity: 1,
          underlayBackdrop: 0.45,
          hiddenAutoFix: true,
          hiddenAutoColor: true,
          hiddenFixStrength: 0.95,
          hiddenMarkerStyle: "square",
          hiddenProtectFunctionModules: true,
          hiddenLightModules: false,
          hiddenKeepJoin: true
        }
      });
    },
    watermark: function watermark(src) {
      return deepMerge(QRCheese.presets.safe(), {
        logo: {
          src: src || "",
          mode: "watermark",
          watermarkOpacity: 0.28,
          watermarkSize: 0.72,
          watermarkPlacement: "center",
          watermarkBackdrop: 0.35,
          watermarkGrayscale: false
        }
      });
    },
    imageFill: function imageFill(src) {
      return deepMerge(QRCheese.presets.safe(), {
        logo: {
          src: src || "",
          mode: "image-fill",
          imageFillMode: "cover",
          imageFillSample: "average",
          imageFillMinContrast: 0.42,
          imageFillProtectFunctionModules: true,
          imageFillFallbackColor: "#0f172a",
          imageFillBoostContrast: true,
          imageFillMaxColors: 96,
          imageFillColorStep: 24
        }
      });
    },
    artistic: function artistic() {
      return {
        errorCorrection: "H",
        margin: 4,
        moduleStyle: "rounded",
        moduleAltStyles: ["diamond", "bars-horizontal", "bars-vertical"],
        moduleShapeMode: "neighbors",
        moduleJoin: true,
        moduleConnectorMode: "orthogonal",
        moduleConnectorShape: "rounded-bridge",
        moduleConnectorBleed: 0.05,
        scanSafeMode: true,
        paints: {
          modules: {
            type: "linear",
            angle: 34,
            stops: [
              { offset: 0, color: "#10253a" },
              { offset: 0.55, color: "#0f766e" },
              { offset: 1, color: "#2563eb" }
            ]
          }
        }
      };
    },
    efqrcodeLike: function efqrcodeLike(src) {
      return deepMerge(QRCheese.presets.imageFill(src), {
        moduleStyle: "rounded",
        moduleJoin: true,
        eyeFrameStyle: "rounded",
        eyeBallStyle: "circle",
        logo: {
          imageFillMode: "cover",
          imageFillSample: "average",
          imageFillSaturation: 1.15
        }
      });
    }
  };
  QRCheese.presets.hidden = QRCheese.presets.underlay;
  QRCheese.presets.resampleImage = function resampleImage(src) {
    return deepMerge(QRCheese.presets.imageFill(src), {
      logo: {
        mode: "resample-image",
        resampleMode: "cover",
        resampleCell: "average",
        resampleContrast: 1.15,
        resampleProtectFunctionModules: true,
        resamplePixelated: true,
        resampleQuantizeColors: true,
        resampleLightModules: true,
        resampleBackgroundBlend: 0.82
      }
    });
  };
  QRCheese.defaults = deepMerge(DEFAULTS, {});
  QRCheese.styles = {
    modules: MODULE_STYLES.slice(),
    moduleShapeModes: MODULE_SHAPE_MODES.slice(),
    moduleColorModes: MODULE_COLOR_MODES.slice(),
    moduleConnectorModes: MODULE_CONNECTOR_MODES.slice(),
    moduleConnectorShapes: MODULE_CONNECTOR_SHAPES.slice(),
    moduleJoinModes: MODULE_JOIN_MODES.slice(),
    renderQualities: RENDER_QUALITIES.slice(),
    renderFlags: ["pixelPerfect", "snapSquareModules"],
    imagePlacements: IMAGE_PLACEMENTS.slice(),
    imageSampleModes: IMAGE_SAMPLE_MODES.slice(),
    dataModes: ["numeric", "alphanumeric", "byte"],
    eyeFrame: EYE_FRAME_STYLES.slice(),
    eyeBall: EYE_BALL_STYLES.slice(),
    paintTypes: ["solid", "linear", "radial"],
    logoModes: ["center", "underlay", "hidden", "watermark", "image-fill", "resample-image"],
    crossOriginModes: ["", "anonymous", "use-credentials"],
    hiddenMarkerStyles: ["match"].concat(MODULE_STYLES.slice()),
    hiddenEffects: ["adaptive", "invert"]
  };

  global.QRCheese = QRCheese;
})(typeof window !== "undefined" ? window : globalThis);

System.utilities.engines.QRCheese=window.QRCheese;
})(window,System);
