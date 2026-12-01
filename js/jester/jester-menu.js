/**
 * F-14 Jester / Iceman 环形指令菜单 —— mdBook 嵌入式组件。
 *
 * 这是 jester-radial-menu-vue（Vue 2 + Element UI 单页应用）的无框架重构版：
 * - 不再自带页面外壳，挂载到任意一个 `.jester-menu` 容器上；
 * - 不再依赖 Vue / Element UI / jQuery，也没有构建步骤；
 * - 数据来自 js/jester/jester-menu-data.js；
 * - 每个实例拥有独立状态，可以在同一页放多个菜单；
 * - 画布逻辑尺寸为 700×700，按容器宽度缩放并用 devicePixelRatio 保持清晰；
 * - 交互与原型一致：扇区高亮、左键进入、右键返回、中心区域回主菜单，
 *   并额外提供键盘（1–8 / Enter / Backspace / Esc / Home）和触屏支持。
 *
 * 用法（Markdown 中直接写 HTML）：
 *
 *   <div class="jester-menu"
 *        data-open="AIR TO GROUND"
 *        data-state='{"a2g":{"weaponActive":"MK-82"}}'></div>
 *
 * 详细属性说明见仓库根目录 JESTER_MENU.md。
 */
(function (global) {
  "use strict";

  var VERSION = "2.0.0";

  // ---------------------------------------------------------------------------
  // 画布几何常量（与 Vue 原型保持一致的半径、字号、坐标公式）
  // ---------------------------------------------------------------------------

  var DESIGN_SIZE = 700; // 逻辑画布边长；原型的菜单图形只占中间 600px
  var CENTER = DESIGN_SIZE / 2;
  var RADIUS = {
    inner: 115,
    outer: 300,
    label: 230,
    number: 145,
  };
  var SECTOR_COUNT = 8;
  var HALF_SECTOR = Math.PI / 8;
  var BACKGROUND_SIZE = 600;
  var BACKGROUND_COLOR = "#242424";
  var ROOT_COLOR = "#fd9201";
  var NEUTRAL_COLOR = "#d8d8d8";
  var TEXT_COLOR = "rgba(255, 255, 255, 1)";
  var MUTED_COLOR = "rgba(255, 255, 255, 0.3)";
  var HIGHLIGHT_COLOR = "rgba(255, 255, 255, 0.1)";
  var CLICK_DRAG_TOLERANCE = 14; // CSS 像素；超过则视为拖拽/滚动而不是点选
  var MAX_LABEL_WIDTH = 220; // 逻辑像素；超长名称会缩小字号避免贴边/裁切

  var FONT_LATIN =
    '"Trebuchet MS", "Segoe UI", Arial, sans-serif';
  var FONT_CJK =
    '"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Source Han Sans SC", "WenQuanYi Micro Hei", sans-serif';
  var FONT_DISPLAY = 'BebasNeue, "Arial Narrow", sans-serif';

  // 脚本自身位置 -> 资源目录（默认 <book>/jester/）。可用 data-assets 覆盖。
  var SCRIPT_SRC = (function () {
    try {
      var script = document.currentScript;
      if (script && script.src) return script.src;
    } catch (error) {
      /* ignore */
    }
    return "";
  })();

  function computeDefaultAssetBase() {
    if (global.JESTER_MENU_ASSETS) return String(global.JESTER_MENU_ASSETS);
    if (SCRIPT_SRC) {
      try {
        return new URL("../../jester/", SCRIPT_SRC).href;
      } catch (error) {
        /* ignore */
      }
    }
    try {
      return new URL("jester/", document.baseURI).href;
    } catch (error) {
      return "jester/";
    }
  }

  var DEFAULT_ASSET_BASE = computeDefaultAssetBase();

  // ---------------------------------------------------------------------------
  // 小工具
  // ---------------------------------------------------------------------------

  function warn(message) {
    if (global.console && global.console.warn) {
      global.console.warn("[jester-menu] " + message);
    }
  }

  function asLines(value) {
    if (Array.isArray(value)) {
      return value.map(function (line) {
        return String(line);
      });
    }
    if (value === undefined || value === null || value === "") return [];
    return [String(value)];
  }

  function joinLines(value) {
    return asLines(value).join(" ");
  }

  function normalizeToken(value) {
    return String(value).replace(/\s+/g, " ").trim().toLowerCase();
  }

  function isBlank(entry) {
    return !entry || entry.name === "_blank";
  }

  function normalizeLanguage(value) {
    return String(value || "").toLowerCase() === "en" ? "en" : "cn";
  }

  function normalizeAi(value) {
    return String(value || "").toLowerCase() === "iceman" ? "iceman" : "jester";
  }

  function distance(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function distanceFromCenter(point) {
    return distance(point, { x: CENTER, y: CENTER });
  }

  /**
   * 与原型相同的扇区判定：
   * 先把向量旋转 -67.5°，再以 45° 为步长取整；索引 0 在正上方，顺时针递增。
   * 等价于 (θ + 157.5°) / 45° - 1。
   */
  function sectorIndexFromPoint(point) {
    var angle = Math.atan2(point.y - CENTER, point.x - CENTER);
    var raw = Math.floor((angle + (Math.PI * 7) / 8) / (Math.PI / 4)) - 1;
    return ((raw % SECTOR_COUNT) + SECTOR_COUNT) % SECTOR_COUNT;
  }

  function parseJsonAttribute(value) {
    if (!value) return {};
    try {
      var parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      warn("data-state 不是合法 JSON：" + error.message);
      return {};
    }
  }

  function mergeStates(base, extra) {
    var result = {};
    Object.keys(base || {}).forEach(function (system) {
      result[system] = Object.assign({}, base[system]);
    });
    Object.keys(extra || {}).forEach(function (system) {
      result[system] = Object.assign({}, result[system], extra[system]);
    });
    return result;
  }

  function buildLabels(data, language) {
    var labels = data.labels || {};
    var fallback = labels.cn || {};
    var source = labels[language] || fallback;
    var result = Object.assign({}, fallback, source);
    result.category = Object.assign(
      {},
      labels.category,
      fallback.category,
      source.category,
    );
    return result;
  }

  function createElement(tagName, className) {
    var element = document.createElement(tagName);
    if (className) element.className = className;
    return element;
  }

  // ---------------------------------------------------------------------------
  // 组件
  // ---------------------------------------------------------------------------

  function JesterRadialMenu(element, options) {
    if (!element) throw new TypeError("JesterRadialMenu 需要传入容器元素");
    options = options || {};

    this.element = element;
    this.data = options.data || global.JesterMenuData;
    if (!this.data || !this.data.menus) {
      throw new Error(
        "未找到 JesterMenuData，请先加载 js/jester/jester-menu-data.js",
      );
    }

    this.categoryIndex = new Map();
    (this.data.categories || []).forEach(
      function (category) {
        this.categoryIndex.set(
          String(category.name || "").toLowerCase(),
          category,
        );
      }.bind(this),
    );
    this.neutralCategory = this.categoryIndex.get("") || {
      name: "",
      color: NEUTRAL_COLOR,
      icon: null,
    };

    this.lang = normalizeLanguage(
      element.dataset.lang || options.lang || "cn",
    );
    this.ai = normalizeAi(element.dataset.ai || options.ai || "jester");
    this.labels = buildLabels(this.data, this.lang);
    this.states = mergeStates(
      this.data.states,
      parseJsonAttribute(element.dataset.state),
    );

    this.menu = [];
    this.title = null;
    this.stack = []; // [{ menu, title }]

    this.pointer = null;
    this.pointerInside = false;
    this.hoverSector = -1;
    this.pressed = false;
    this.pressClientX = 0;
    this.pressClientY = 0;

    this.images = {};
    this._loadingImages = {};
    this.dpr = 1;
    this.frameHandle = 0;
    this.resizeHandle = 0;
    this.destroyed = false;
    this._labelFontCache = new Map();
    this._uiSignature = "";

    var explicitAssets = element.dataset.assets;
    this.assetBase = explicitAssets
      ? new URL(explicitAssets, document.baseURI).href
      : DEFAULT_ASSET_BASE;
    if (this.assetBase.charAt(this.assetBase.length - 1) !== "/") {
      this.assetBase += "/";
    }

    this._buildDom();
    this._bindEvents();
    this._resetRoot();
    this._loadImages();
    this._resizeCanvas();
    this._applyOpenPath(element.dataset.open);
    this._render();
    this._loadFonts();
    this._syncLabels();

    element.classList.add("jester-menu--ready");
    element.jesterRadialMenu = this;

    // 默认不在 mdbook-pdf 输出中显示（页面已有静态截图）；
    // 用 data-print="show" 让它在 PDF 中也出现。
    var printMode = String(element.dataset.print || "").toLowerCase();
    if (printMode !== "show") {
      this.element.classList.add("jester-menu--no-print");
    }
  }

  JesterRadialMenu.prototype._buildDom = function () {
    var element = this.element;
    element.textContent = "";
    element.classList.add("jester-menu");

    var frame = createElement("div", "jester-menu__frame");
    this.canvas = document.createElement("canvas");
    this.canvas.className = "jester-menu__canvas";
    this.canvas.setAttribute("tabindex", "0");
    this.canvas.setAttribute("role", "application");
    frame.appendChild(this.canvas);
    this.frame = frame;

    var bar = createElement("div", "jester-menu__bar");
    this.bar = bar;

    var langGroup = this._createGroup(this.labels.language);
    this.langGroup = langGroup;
    this.buttonLangCn = this._createButton(langGroup, "lang", "cn", "中文");
    this.buttonLangEn = this._createButton(langGroup, "lang", "en", "EN");

    var aiGroup = this._createGroup(this.labels.ai);
    this.aiGroup = aiGroup;
    this.buttonJester = this._createButton(
      aiGroup,
      "ai",
      "jester",
      this.labels.jester,
    );
    this.buttonIceman = this._createButton(
      aiGroup,
      "ai",
      "iceman",
      this.labels.iceman,
    );

    var navGroup = this._createGroup("");
    this.buttonBack = this._createButton(
      navGroup,
      "back",
      "",
      this.labels.back,
    );
    this.buttonHome = this._createButton(
      navGroup,
      "home",
      "",
      this.labels.home,
    );

    bar.appendChild(langGroup);
    bar.appendChild(aiGroup);
    bar.appendChild(navGroup);

    var status = createElement("p", "jester-menu__status");
    this.pathElement = createElement("span", "jester-menu__path");
    this.pathElement.setAttribute("aria-live", "polite");
    this.hintElement = createElement("span", "jester-menu__hint");
    status.appendChild(this.pathElement);
    status.appendChild(this.hintElement);
    this.status = status;

    element.appendChild(frame);
    element.appendChild(bar);
    element.appendChild(status);

    if (!element.hasAttribute("role")) element.setAttribute("role", "group");
  };

  JesterRadialMenu.prototype._createGroup = function (ariaLabel) {
    var group = createElement("div", "jester-menu__group");
    if (ariaLabel) group.setAttribute("aria-label", ariaLabel);
    group.setAttribute("role", "group");
    return group;
  };

  JesterRadialMenu.prototype._createButton = function (
    parent,
    action,
    value,
    label,
  ) {
    var button = createElement("button", "jester-menu__button");
    button.type = "button";
    button.setAttribute("data-action", action);
    if (value) button.setAttribute("data-value", value);
    button.textContent = label;
    button.addEventListener("click", this._onButtonClick.bind(this));
    parent.appendChild(button);
    return button;
  };

  JesterRadialMenu.prototype._onButtonClick = function (event) {
    var button = event.currentTarget;
    var action = button.getAttribute("data-action");
    if (action === "lang") {
      this.setLanguage(button.getAttribute("data-value"));
    } else if (action === "ai") {
      this.setAi(button.getAttribute("data-value"));
    } else if (action === "back") {
      this.back();
    } else if (action === "home") {
      this.home();
    }
  };

  JesterRadialMenu.prototype._bindEvents = function () {
    var canvas = this.canvas;
    this._handlers = {
      pointermove: this._onPointerMove.bind(this),
      pointerleave: this._onPointerLeave.bind(this),
      pointerdown: this._onPointerDown.bind(this),
      pointerup: this._onPointerUp.bind(this),
      pointercancel: this._onPointerCancel.bind(this),
      contextmenu: this._onContextMenu.bind(this),
      keydown: this._onKeyDown.bind(this),
      documentKeydown: this._onDocumentKeyDown.bind(this),
      resize: this._onWindowResize.bind(this),
    };
    canvas.addEventListener("pointermove", this._handlers.pointermove);
    canvas.addEventListener("pointerleave", this._handlers.pointerleave);
    canvas.addEventListener("pointerdown", this._handlers.pointerdown);
    canvas.addEventListener("pointerup", this._handlers.pointerup);
    canvas.addEventListener("pointercancel", this._handlers.pointercancel);
    canvas.addEventListener("contextmenu", this._handlers.contextmenu);
    canvas.addEventListener("keydown", this._handlers.keydown);
    document.addEventListener("keydown", this._handlers.documentKeydown);
    global.addEventListener("resize", this._handlers.resize);
    global.addEventListener("orientationchange", this._handlers.resize);
  };

  // ---------------------------------------------------------------------------
  // 导航状态
  // ---------------------------------------------------------------------------

  JesterRadialMenu.prototype._rootMenu = function () {
    return this.data.menus[this.ai] || [];
  };

  JesterRadialMenu.prototype._resetRoot = function () {
    this.menu = this._rootMenu();
    this.stack = [];
    this.title = {
      raw: "Main Menu",
      alias: this.labels.mainMenu,
      category: "",
      remark: "",
    };
    this.hoverSector = -1;
  };

  JesterRadialMenu.prototype._titleFor = function (entry) {
    var raw = joinLines(entry.name);
    var alias = joinLines(entry.a) || raw;
    return {
      raw: raw,
      alias: alias,
      category: entry.category || "",
      remark: entry.remark || "",
    };
  };

  JesterRadialMenu.prototype.enter = function (index) {
    if (index < 0 || index >= SECTOR_COUNT) return false;
    var entry = this.menu[index];
    if (isBlank(entry)) return false;
    var children = entry.children || [];
    if (children.length === 0) return false;
    this.stack.push({ menu: this.menu, title: this.title });
    this.menu = children;
    this.title = this._titleFor(entry);
    this.hoverSector = -1;
    this._render();
    return true;
  };

  JesterRadialMenu.prototype.back = function () {
    if (this.stack.length === 0) return false;
    var previous = this.stack.pop();
    this.menu = previous.menu;
    this.title = previous.title;
    this.hoverSector = -1;
    this._render();
    return true;
  };

  JesterRadialMenu.prototype.home = function () {
    if (this.stack.length === 0) {
      // 已经在主菜单，仍然刷新一次状态，便于外部调用。
      this._resetRoot();
      this._render();
      return false;
    }
    this._resetRoot();
    this._render();
    return true;
  };

  /**
   * data-open 支持 "/" 或 ">" 分隔的路径，每一段可以是：
   * - 1 基序号，例如 "4"；
   * - 英文原始名，例如 "AIR TO GROUND"；
   * - 中文译名，例如 "空对地"。
   */
  JesterRadialMenu.prototype.openPath = function (path) {
    var tokens;
    if (Array.isArray(path)) {
      tokens = path;
    } else {
      tokens = String(path || "").split(/[\/>›]/);
    }
    tokens = tokens
      .map(function (token) {
        return String(token).trim();
      })
      .filter(Boolean);

    this._resetRoot();
    for (var i = 0; i < tokens.length; i += 1) {
      var index = this._findEntryIndex(tokens[i]);
      if (index < 0) {
        throw new Error(
          '找不到菜单项 "' + tokens[i] + '"（路径：' + tokens.join(" / ") + "）",
        );
      }
      if (!this.enter(index)) {
        throw new Error(
          '菜单项 "' + tokens[i] + '" 没有子菜单，不能作为路径节点',
        );
      }
    }
    this._render();
  };

  JesterRadialMenu.prototype._applyOpenPath = function (path) {
    if (!path) return;
    try {
      this.openPath(path);
    } catch (error) {
      warn(error.message);
    }
  };

  JesterRadialMenu.prototype._findEntryIndex = function (token) {
    if (/^\d+$/.test(token)) {
      var numeric = parseInt(token, 10) - 1;
      if (
        numeric >= 0 &&
        numeric < this.menu.length &&
        !isBlank(this.menu[numeric])
      ) {
        return numeric;
      }
    }
    var normalized = normalizeToken(token);
    for (var i = 0; i < this.menu.length; i += 1) {
      var entry = this.menu[i];
      if (isBlank(entry)) continue;
      var candidates = [joinLines(entry.name), joinLines(entry.a)];
      for (var j = 0; j < candidates.length; j += 1) {
        if (candidates[j] && normalizeToken(candidates[j]) === normalized) {
          return i;
        }
      }
    }
    return -1;
  };

  JesterRadialMenu.prototype.setLanguage = function (language) {
    var next = normalizeLanguage(language);
    if (next === this.lang) return;
    this.lang = next;
    this.labels = buildLabels(this.data, next);
    this._syncLabels();
    this._render();
  };

  JesterRadialMenu.prototype.setAi = function (ai) {
    var next = normalizeAi(ai);
    if (next === this.ai) return;
    this.ai = next;
    this._ensureBackground(next);
    this._resetRoot();
    this._render();
    this._syncLabels();
  };

  // ---------------------------------------------------------------------------
  // 交互
  // ---------------------------------------------------------------------------

  JesterRadialMenu.prototype._canvasPoint = function (event) {
    var rect = this.canvas.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return null;
    return {
      x: ((event.clientX - rect.left) * DESIGN_SIZE) / rect.width,
      y: ((event.clientY - rect.top) * DESIGN_SIZE) / rect.height,
    };
  };

  JesterRadialMenu.prototype._trackPointer = function (event) {
    var point = this._canvasPoint(event);
    if (!point) return null;
    this.pointer = point;
    this.pointerInside = true;
    this.hoverSector =
      distanceFromCenter(point) > RADIUS.inner
        ? sectorIndexFromPoint(point)
        : -1;
    this._scheduleRender();
    return point;
  };

  JesterRadialMenu.prototype._onPointerMove = function (event) {
    this._trackPointer(event);
  };

  JesterRadialMenu.prototype._onPointerLeave = function () {
    this.pointer = null;
    this.pointerInside = false;
    this.hoverSector = -1;
    this._scheduleRender();
  };

  JesterRadialMenu.prototype._onPointerDown = function (event) {
    if (event.button !== undefined && event.button !== 0) return;
    this.pressed = true;
    this.pressClientX = event.clientX;
    this.pressClientY = event.clientY;
    this._trackPointer(event);
    try {
      this.canvas.focus({ preventScroll: true });
    } catch (error) {
      try {
        this.canvas.focus();
      } catch (ignored) {
        /* ignore */
      }
    }
    if (event.pointerType !== "touch" && event.preventDefault) {
      event.preventDefault();
    }
  };

  JesterRadialMenu.prototype._onPointerUp = function (event) {
    if (!this.pressed) return;
    this.pressed = false;

    var dx = event.clientX - this.pressClientX;
    var dy = event.clientY - this.pressClientY;
    if (Math.sqrt(dx * dx + dy * dy) > CLICK_DRAG_TOLERANCE) {
      this._trackPointer(event);
      return;
    }

    var point = this._trackPointer(event);
    if (!point) return;
    this._activatePoint(point);
  };

  JesterRadialMenu.prototype._onPointerCancel = function () {
    this.pressed = false;
  };

  JesterRadialMenu.prototype._onContextMenu = function (event) {
    if (event.preventDefault) event.preventDefault();
    this.back();
  };

  JesterRadialMenu.prototype._activatePoint = function (point) {
    if (distanceFromCenter(point) <= RADIUS.inner) {
      this.home();
      return;
    }
    var index = sectorIndexFromPoint(point);
    if (!this.enter(index)) {
      // 与原型一致：点到空扇区或叶子节点时不动作，只更新高亮。
      this._render();
    }
  };

  JesterRadialMenu.prototype._onKeyDown = function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    var key = event.key;
    var handled = true;

    if (/^[1-8]$/.test(key)) {
      this.enter(parseInt(key, 10) - 1);
    } else if (key === "Enter" || key === " ") {
      if (this.hoverSector >= 0) this.enter(this.hoverSector);
    } else if (key === "Backspace" || key === "Escape") {
      this.back();
    } else if (key === "Home") {
      this.home();
    } else {
      handled = false;
    }

    if (handled && event.preventDefault) event.preventDefault();
  };

  /**
   * 指针悬停在转盘上时，即使画布没有获得焦点，也支持直接按数字键选择，
   * 与手册中的游戏操作描述一致；输入框聚焦时不拦截。
   */
  JesterRadialMenu.prototype._onDocumentKeyDown = function (event) {
    if (!this.pointerInside || event.defaultPrevented) return;
    var target = event.target;
    var tag = target && target.tagName ? String(target.tagName).toUpperCase() : "";
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      (target && target.isContentEditable)
    ) {
      return;
    }
    this._onKeyDown(event);
  };

  JesterRadialMenu.prototype._onWindowResize = function () {
    // 窗口缩放/浏览器缩放大致稳定后再重建 backing store，避免频繁
    // 重置大画布造成卡顿。
    if (this.resizeHandle) return;
    var self = this;
    this.resizeHandle = global.setTimeout(function () {
      self.resizeHandle = 0;
      self._resizeCanvas();
      self._scheduleRender();
    }, 150);
  };

  // ---------------------------------------------------------------------------
  // 绘制
  // ---------------------------------------------------------------------------

  JesterRadialMenu.prototype._resizeCanvas = function () {
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    this.dpr = dpr;
    this.canvas.width = Math.round(DESIGN_SIZE * dpr);
    this.canvas.height = Math.round(DESIGN_SIZE * dpr);
    this.ctx = this.canvas.getContext("2d");
    if (this.ctx && "imageSmoothingQuality" in this.ctx) {
      this.ctx.imageSmoothingEnabled = true;
      this.ctx.imageSmoothingQuality = "high";
    }
  };

  JesterRadialMenu.prototype._scheduleRender = function () {
    if (this.destroyed || this.frameHandle) return;
    var self = this;
    var raf = global.requestAnimationFrame || function (callback) {
      return global.setTimeout(callback, 16);
    };
    this.frameHandle = raf(function () {
      self.frameHandle = 0;
      self._render();
    });
  };

  JesterRadialMenu.prototype._render = function () {
    if (this.destroyed) return;
    if (!this.ctx) this.ctx = this.canvas.getContext("2d");
    if (!this.ctx) return;

    var ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, DESIGN_SIZE, DESIGN_SIZE);

    this._drawBackground();
    this._drawRingFrame();
    this._drawContextDetail();
    if (this.pointerInside && this.pointer) {
      this._drawSelectorLine(this.pointer);
    }
    this._syncUi();
  };

  JesterRadialMenu.prototype._drawBackground = function () {
    var ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = BACKGROUND_COLOR;
    ctx.fillRect(0, 0, DESIGN_SIZE, DESIGN_SIZE);
    var image =
      this.ai === "iceman"
        ? this.images.backgroundIceman
        : this.images.backgroundJester;
    if (image) {
      ctx.drawImage(
        image,
        CENTER - BACKGROUND_SIZE / 2,
        CENTER - BACKGROUND_SIZE / 2,
        BACKGROUND_SIZE,
        BACKGROUND_SIZE,
      );
    }
    ctx.restore();
  };

  JesterRadialMenu.prototype._drawRingFrame = function () {
    var distanceFromCenter =
      this.pointer !== null ? distanceFromCenterOf(this.pointer) : 0;

    for (var i = 0; i < SECTOR_COUNT; i += 1) {
      var centerLine = -Math.PI / 2 + i * 2 * HALF_SECTOR;
      var entry = this.menu[i];
      var active =
        this.hoverSector === i &&
        distanceFromCenter > RADIUS.inner &&
        !isBlank(entry);

      this._drawSector(
        centerLine,
        HALF_SECTOR,
        active ? HIGHLIGHT_COLOR : "",
      );
      this._drawEntryText(centerLine, HALF_SECTOR, i);
    }
  };

  // 避免与局部变量同名（原型的 calcClickDistance 语义保持不变）。
  function distanceFromCenterOf(point) {
    return distance(point, { x: CENTER, y: CENTER });
  }

  JesterRadialMenu.prototype._drawSector = function (center, gap, fill) {
    var ctx = this.ctx;
    ctx.strokeStyle = MUTED_COLOR;
    ctx.beginPath();
    ctx.arc(
      CENTER,
      CENTER,
      RADIUS.outer,
      center - gap,
      center + gap,
    );
    ctx.arc(
      CENTER,
      CENTER,
      RADIUS.inner,
      center + gap,
      center - gap,
      true,
    );
    ctx.closePath();

    var triangle = this.images.triangles;
    if (triangle) {
      var refX = CENTER + RADIUS.outer * Math.sin(-center + gap);
      var refY = CENTER + RADIUS.outer * Math.cos(-center + gap);
      ctx.save();
      ctx.translate(refX, refY);
      ctx.rotate(center - gap);
      ctx.translate(-refX, -refY);
      ctx.drawImage(triangle, 0, 0, 36, 27, refX - 13, refY - 16, 27, 20);
      ctx.restore();
    }

    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
  };

  JesterRadialMenu.prototype._drawEntryText = function (center, gap, index) {
    var entry = this.menu[index];
    if (isBlank(entry)) return;

    var ctx = this.ctx;
    var useCn = this.lang === "cn";
    var nameLines = asLines(entry.name);
    var aliasLines = asLines(entry.a);
    var lines = useCn && aliasLines.length > 0 ? aliasLines : nameLines;
    if (lines.length === 0) return;

    var textAngle = -center + 4 * gap;
    var refX = CENTER + RADIUS.label * Math.sin(textAngle);
    var refY = CENTER + RADIUS.label * Math.cos(textAngle);
    var category = this._categoryFor(entry.category);
    var categoryColor = (category && category.color) || NEUTRAL_COLOR;
    var categoryLabel = this._categoryLabel(entry.category);

    var triangle = this.images.triangles;
    if (triangle) {
      var innerX = CENTER + (RADIUS.inner - 3) * Math.sin(textAngle);
      var innerY = CENTER + (RADIUS.inner - 3) * Math.cos(textAngle);
      ctx.save();
      ctx.translate(innerX, innerY);
      ctx.rotate(center + 6 * gap);
      ctx.translate(-innerX, -innerY);
      ctx.drawImage(
        triangle,
        36,
        0,
        36,
        27,
        innerX - 16,
        innerY - 16,
        27,
        20,
      );
      ctx.restore();
    }

    ctx.fillStyle = TEXT_COLOR;
    ctx.textAlign = "center";
    ctx.font = this._uiFont(this._fitLabelFont(lines));

    var multiLine = lines.length > 1;
    var iconY;
    if (multiLine) {
      var startY = refY - lines.length * 18 + 25;
      iconY = startY - 48;
      this._drawCategoryIcon(entry.category, refX, iconY);
      var lineY = startY;
      for (var i = 0; i < lines.length; i += 1) {
        lineY += 20;
        ctx.fillText(lines[i], refX, lineY);
      }
    } else {
      iconY = refY - 58;
      this._drawCategoryIcon(entry.category, refX, iconY);
      ctx.fillText(lines[0], refX, refY + 10);
    }

    if (categoryLabel) {
      ctx.font = this._uiFont(12);
      ctx.fillStyle = categoryColor;
      ctx.fillText(categoryLabel, refX, multiLine ? refY + 50 : refY + 30);
    }

    var numberX = CENTER + RADIUS.number * Math.sin(textAngle);
    var numberY = CENTER + RADIUS.number * Math.cos(textAngle);
    ctx.fillStyle = TEXT_COLOR;
    ctx.font = this._uiFont(32);
    ctx.fillText(String(index + 1), numberX, numberY + 16);
    ctx.font = this._uiFont(10);
    ctx.fillText(
      useCn ? this.labels.press : "PRESS",
      numberX - 25,
      numberY + 16,
    );
  };

  /**
   * 根据文本实际宽度缩小字号，避免少数超长英文名在 700px 画布上被裁切。
   * 大多数字段仍是 16px，只有超过 MAX_LABEL_WIDTH 的行才会缩到 11px。
   */
  JesterRadialMenu.prototype._fitLabelFont = function (lines) {
    var cacheKey = this.lang + "|" + lines.join("\u0001");
    if (this._labelFontCache.has(cacheKey)) {
      return this._labelFontCache.get(cacheKey);
    }
    var size = 16;
    var ctx = this.ctx;
    if (!ctx || !ctx.measureText) return size;
    while (size > 11) {
      ctx.font = this._uiFont(size);
      var widest = 0;
      for (var i = 0; i < lines.length; i += 1) {
        widest = Math.max(widest, ctx.measureText(lines[i]).width);
      }
      if (widest <= MAX_LABEL_WIDTH) break;
      size -= 1;
    }
    this._labelFontCache.set(cacheKey, size);
    return size;
  };

  JesterRadialMenu.prototype._drawCategoryIcon = function (
    categoryName,
    x,
    y,
  ) {
    if (this.ai !== "jester") return;
    var category = this._categoryFor(categoryName);
    var sprite = this.images.categoryIcons;
    if (!category || !category.icon || !sprite) return;
    this.ctx.drawImage(
      sprite,
      category.icon.x,
      category.icon.y,
      category.icon.w,
      category.icon.h,
      x - 24,
      y,
      48,
      48,
    );
  };

  JesterRadialMenu.prototype._drawContextDetail = function () {
    var ctx = this.ctx;
    var label = this._displayTitle(this.title, this.stack.length === 0);
    var color =
      this.stack.length === 0
        ? ROOT_COLOR
        : this._categoryColor(this.title.category);

    ctx.textAlign = "center";
    ctx.font = "bold 42px " + this._fontStack();
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.fillText(
      this.ai === "iceman" ? "ICEMAN" : "JESTER",
      CENTER,
      CENTER + 60,
    );

    ctx.font = "20px " + FONT_DISPLAY;
    ctx.fillStyle = color;
    ctx.fillText(String(label).toUpperCase(), CENTER, CENTER + 90);

    var remark = this.title.remark;
    if (!remark) return;

    // 与原型一致的内圆顶部半透明遮罩。
    ctx.beginPath();
    ctx.arc(CENTER, CENTER, RADIUS.inner, 0, Math.PI / 16);
    ctx.arc(
      CENTER,
      CENTER,
      RADIUS.inner,
      Math.PI - Math.PI / 16,
      Math.PI,
    );
    ctx.closePath();
    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.fill();

    ctx.font = "20px " + FONT_DISPLAY;
    ctx.fillStyle = color;
    if (String(remark).indexOf("|") >= 0) {
      var layout = String(remark).split("|");
      var system = layout[0].trim();
      var fields = layout[1]
        .split(",")
        .map(function (field) {
          return field.trim();
        });
      var state = this.states[system] || {};
      var values = fields.map(function (field) {
        return state[field] === undefined ? "" : String(state[field]);
      });
      ctx.fillText(values.join(", ").toUpperCase(), CENTER, CENTER + 18);
    } else {
      // 原型这里误画了菜单名；这里显示 remark 本身。
      ctx.fillText(String(remark).toUpperCase(), CENTER, CENTER + 18);
    }
  };

  JesterRadialMenu.prototype._drawSelectorLine = function (point) {
    var ctx = this.ctx;
    ctx.strokeStyle = MUTED_COLOR;
    ctx.beginPath();
    ctx.moveTo(CENTER, CENTER);
    ctx.lineTo(point.x, point.y);
    ctx.closePath();
    ctx.stroke();
  };

  // ---------------------------------------------------------------------------
  // 文案 / 状态同步
  // ---------------------------------------------------------------------------

  JesterRadialMenu.prototype._fontStack = function () {
    return this.lang === "cn" ? FONT_CJK : FONT_LATIN;
  };

  JesterRadialMenu.prototype._uiFont = function (size) {
    return size + "px " + this._fontStack();
  };

  JesterRadialMenu.prototype._categoryFor = function (categoryName) {
    var key = String(categoryName || "").toLowerCase();
    return this.categoryIndex.get(key) || this.neutralCategory;
  };

  JesterRadialMenu.prototype._categoryColor = function (categoryName) {
    var category = this._categoryFor(categoryName);
    return (category && category.color) || ROOT_COLOR;
  };

  JesterRadialMenu.prototype._categoryLabel = function (categoryName) {
    if (this.lang !== "cn") return String(categoryName || "");
    var key = String(categoryName || "").toUpperCase();
    return this.labels.category[key] || "";
  };

  JesterRadialMenu.prototype._displayTitle = function (title, isRoot) {
    if (isRoot) return this.labels.mainMenu;
    return this.lang === "cn" ? title.alias : title.raw;
  };

  JesterRadialMenu.prototype._pathTitles = function () {
    var titles = this.stack.map(function (state) {
      return state.title;
    });
    titles.push(this.title);
    return titles;
  };

  JesterRadialMenu.prototype._syncUi = function () {
    var titles = this._pathTitles();
    var display = titles.map(
      function (title, index) {
        return index === 0 && this.stack.length > 0
          ? this.labels.pathRoot
          : this._displayTitle(title, index === 0);
      }.bind(this),
    );
    var rawPath = titles
      .map(function (title) {
        return title.raw;
      })
      .join(" / ");

    var hover =
      this.hoverSector >= 0 ? String(this.hoverSector + 1) : "";
    if (this.element.dataset.hoverSector !== hover) {
      this.element.dataset.hoverSector = hover;
    }
    this.element.dataset.sectorCount = String(this.menu.length);

    // 指针移动会持续触发重绘，但路径、按钮、ARIA 只在导航或语言变化时更新。
    var signature = this.lang + "|" + this.ai + "|" + rawPath;
    if (signature === this._uiSignature) return;
    this._uiSignature = signature;

    this.element.dataset.lang = this.lang;
    this.element.dataset.ai = this.ai;
    this.element.dataset.menuPath = rawPath;

    this.pathElement.textContent = display.join(" › ");
    this.hintElement.textContent = this.labels.hint;

    this.buttonLangCn.setAttribute(
      "aria-pressed",
      this.lang === "cn" ? "true" : "false",
    );
    this.buttonLangEn.setAttribute(
      "aria-pressed",
      this.lang === "en" ? "true" : "false",
    );
    this.buttonJester.setAttribute(
      "aria-pressed",
      this.ai === "jester" ? "true" : "false",
    );
    this.buttonIceman.setAttribute(
      "aria-pressed",
      this.ai === "iceman" ? "true" : "false",
    );

    var atRoot = this.stack.length === 0;
    this.buttonBack.disabled = atRoot;
    this.buttonHome.disabled = atRoot;

    this.canvas.setAttribute(
      "aria-label",
      this.labels.canvasLabel + "：" + display.join("，"),
    );
  };

  JesterRadialMenu.prototype._syncLabels = function () {
    this.buttonLangCn.textContent = "中文";
    this.buttonLangEn.textContent = "EN";
    this.buttonJester.textContent = this.labels.jester;
    this.buttonIceman.textContent = this.labels.iceman;
    this.buttonBack.textContent = this.labels.back;
    this.buttonHome.textContent = this.labels.home;
    this.langGroup.setAttribute("aria-label", this.labels.language);
    this.aiGroup.setAttribute("aria-label", this.labels.ai);
    this._syncUi();
  };

  // ---------------------------------------------------------------------------
  // 图片与字体
  // ---------------------------------------------------------------------------

  JesterRadialMenu.prototype._loadImage = function (key, relativePath) {
    if (this.images[key] || this._loadingImages[key]) return;
    var self = this;
    var image = new global.Image();
    // 必须持有引用：只由 image.onload 闭包引用自己的话，浏览器可能在
    // 请求完成前回收 Image 并 abort 加载。
    this._loadingImages[key] = image;
    image.onload = function () {
      delete self._loadingImages[key];
      if (self.destroyed) return;
      self.images[key] = image;
      self._scheduleRender();
    };
    image.onerror = function () {
      delete self._loadingImages[key];
      warn("无法加载图片 " + relativePath + "（资源目录：" + self.assetBase + "）");
    };
    image.src = new URL(relativePath, this.assetBase).href;
  };

  JesterRadialMenu.prototype._ensureBackground = function (ai) {
    this._loadImage(
      ai === "iceman" ? "backgroundIceman" : "backgroundJester",
      ai === "iceman"
        ? "img/jui_background_iceman.png"
        : "img/jui_background.png",
    );
  };

  JesterRadialMenu.prototype._loadImages = function () {
    // 背景图按当前机组成员按需加载：iceman 背景只在第一次切换时下载。
    this._ensureBackground(this.ai);
    this._loadImage("triangles", "img/jui_triangles.png");
    this._loadImage("categoryIcons", "img/jester_ui_category_icons.png");
  };

  JesterRadialMenu.prototype._loadFonts = function () {
    var self = this;
    var fonts = document.fonts;
    if (!fonts || !fonts.load) return;
    try {
      fonts.load("20px BebasNeue").then(
        function () {
          self._scheduleRender();
        },
        function () {
          /* ignore */
        },
      );
      if (fonts.ready) {
        fonts.ready.then(function () {
          self._scheduleRender();
        });
      }
    } catch (error) {
      /* ignore */
    }
  };

  JesterRadialMenu.prototype.destroy = function () {
    this.destroyed = true;
    if (this.resizeHandle) {
      global.clearTimeout(this.resizeHandle);
      this.resizeHandle = 0;
    }
    if (this._handlers) {
      this.canvas.removeEventListener("pointermove", this._handlers.pointermove);
      this.canvas.removeEventListener("pointerleave", this._handlers.pointerleave);
      this.canvas.removeEventListener("pointerdown", this._handlers.pointerdown);
      this.canvas.removeEventListener("pointerup", this._handlers.pointerup);
      this.canvas.removeEventListener(
        "pointercancel",
        this._handlers.pointercancel,
      );
      this.canvas.removeEventListener("contextmenu", this._handlers.contextmenu);
      this.canvas.removeEventListener("keydown", this._handlers.keydown);
      document.removeEventListener("keydown", this._handlers.documentKeydown);
      global.removeEventListener("resize", this._handlers.resize);
      global.removeEventListener("orientationchange", this._handlers.resize);
    }
    this.element.textContent = "";
    this.element.classList.remove(
      "jester-menu--ready",
      "jester-menu--no-print",
    );
    delete this.element.jesterRadialMenu;
  };

  // ---------------------------------------------------------------------------
  // 自动初始化
  // ---------------------------------------------------------------------------

  function initJesterMenus(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll(".jester-menu, [data-jester-menu]");
    var instances = [];
    Array.prototype.forEach.call(nodes, function (node) {
      if (node.jesterRadialMenu) {
        instances.push(node.jesterRadialMenu);
        return;
      }
      try {
        instances.push(new JesterRadialMenu(node));
      } catch (error) {
        if (global.console && global.console.error) {
          global.console.error("[jester-menu] 初始化失败：", error);
        }
        node.classList.add("jester-menu--error");
        if (!node.textContent.trim()) {
          node.textContent = "Jester 菜单加载失败，请刷新页面。";
        }
      }
    });
    return instances;
  }

  JesterRadialMenu.init = initJesterMenus;
  JesterRadialMenu.VERSION = VERSION;

  global.JesterRadialMenu = JesterRadialMenu;
  global.initJesterMenus = initJesterMenus;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initJesterMenus();
    });
  } else {
    initJesterMenus();
  }
})(window);
