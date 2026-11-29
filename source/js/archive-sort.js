// aikits.cc 归档页排序切换：默认「最新」= 构建产物的时间序（静态 HTML，SEO 不受影响）
// 「最热」= 阅读量降序，数据来自 pv.js 批量接口（window.__pvData / pv-batch-loaded 事件）
// 状态机 time | pv-wait | pv：URL ?sort=pv 直达最热，localStorage 记忆选择
// 接口未返回时点「最热」只切按钮态（pv-wait），数据到位自动补排；无 JS/接口异常永远是时间序
(function () {
  var KEY = "archive-sort";
  var timeline = document.querySelector(".archive .archive-timeline");
  var btns = document.querySelectorAll(".archive .archive-sort__btn");
  if (!timeline || !btns.length) return; // 仅归档页生效（category/tag 页无切换控件）

  var items = Array.prototype.slice.call(timeline.querySelectorAll(".timeline-item"));
  // 原始 DOM 顺序快照（年份头 + 行卡片交错）：切回「最新」按此复位，对未重排的 DOM 幂等
  var origin = Array.prototype.slice.call(timeline.children);
  var state = "time";

  // 阅读量：取不到（无胶囊/接口未回/无该 path）一律按 -1，稳定排到最后
  function pvOf(item) {
    var el = item.querySelector("[data-pv-path]");
    if (!el || !window.__pvData) return -1;
    var v = window.__pvData[el.getAttribute("data-pv-path")];
    return typeof v === "number" ? v : -1;
  }

  // 纯排序决策：阅读量降序，同值/缺失保持原相对顺序（即时间序）
  function rankByPv(list) {
    return list.slice().sort(function (a, b) {
      var d = pvOf(b) - pvOf(a);
      if (d !== 0) return d;
      return list.indexOf(a) - list.indexOf(b);
    });
  }

  function applyPv() {
    var sorted = rankByPv(items);
    timeline.classList.add("pv-mode");
    sorted.forEach(function (el, i) {
      if (i < 3) el.classList.add("is-top3"); // TOP3 序号实底强调（年份头隐藏后 nth-child 不可靠）
      timeline.appendChild(el); // appendChild 顺序重排，隐藏的年份头自然沉底
    });
  }

  function restore() {
    timeline.classList.remove("pv-mode");
    items.forEach(function (el) { el.classList.remove("is-top3"); });
    origin.forEach(function (el) { timeline.appendChild(el); });
  }

  function paint(m) { // 只切按钮激活态，不动 DOM
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-sort") === m;
      btns[i].classList.toggle("is-active", on);
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function setMode(m) {
    if (m === "pv") {
      if (!window.__pvData) { state = "pv-wait"; paint("pv"); return; }
      state = "pv";
      paint("pv");
      applyPv();
    } else {
      state = "time";
      paint("time");
      restore();
    }
    try { localStorage.setItem(KEY, m); } catch (e) {}
  }

  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      var m = this.getAttribute("data-sort");
      if (m === "time" && state !== "time") setMode("time");
      else if (m === "pv" && state === "time") setMode("pv");
      // pv-wait 下再点「最热」不重复动作
    });
  }

  // pv 数据到位：只补排挂起中的 pv-wait（用户已切回时间序时不打扰）
  document.addEventListener("pv-batch-loaded", function () {
    if (state === "pv-wait") setMode("pv");
  });

  // 初始意愿：URL ?sort=pv > localStorage 记忆 > 默认时间序
  var urlPv = /(^|&)sort=pv(&|$)/.test(location.search.replace(/^\?/, ""));
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (urlPv || saved === "pv") setMode("pv");
})();
