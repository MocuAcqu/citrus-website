/* 動畫：A1 淡入、A2 遮罩標題、B4 故事橫捲、C3 磁吸、D6 鼓起分頁、D10 主視覺輪播、角色走路。
   使用者的裝置設定「減少動態」時，只換畫面，不移動。 */
(function () {
  var q = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches, ease = "cubic-bezier(.16,1,.3,1)";
  function once(els, th, fn) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }); }, { threshold: th }); els.forEach(function (e) { io.observe(e); }); }
  if (!calm) {
    // A2：頁面大標與段落標題從遮罩裡升起
    var H = all("main h1, main h2:not(.vh)"); H.forEach(function (h) { h.innerHTML = '<span class="mk"><span>' + h.innerHTML + "</span></span>"; });
    once(H, .2, function (h) { requestAnimationFrame(function () { requestAnimationFrame(function () { h.firstChild.classList.add("in"); }); }); });
    // A1：只有一開始在畫面外的才淡入，每組依序出現
    all((innerWidth > 700 ? ".po, " : "") + ".c12, .tw, .sx, .sp dl, .tc, .visit, .two, .news .sec, .pc").forEach(function (g) { [].forEach.call(g.children, function (e, i) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add("rv"); e.style.setProperty("--d", Math.min(i, 4) * .09 + "s"); } }); });
    once(all(".rv"), .12, function (e) { e.classList.add("in"); e.addEventListener("transitionend", function f(v) { if (v.propertyName == "transform" && v.target == e) { e.classList.remove("rv", "in"); e.removeEventListener("transitionend", f); } }); });
    // C3：主要按鈕會被滑鼠吸過去一點
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) all(".hx .b, .line .b, .hd .b, .yard .b, .tw .b").forEach(function (b) {
      b.classList.add("mg");
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.setProperty("--dx", (e.clientX - r.left - r.width / 2) * .2 + "px"); b.style.setProperty("--dy", (e.clientY - r.top - r.height / 2) * .28 + "px"); });
      b.addEventListener("pointerleave", function () { b.style.removeProperty("--dx"); b.style.removeProperty("--dy"); });
    });
    // 頁尾角色：走路的走進來，其他的跳一下
    var P = q(".pals"); if (P) once([P], .5, function () {
      all("img", P).forEach(function (m, i) {
        if (m.className == "m-kid") { var d = -(m.getBoundingClientRect().right + 30), k = []; for (var s = 0; s <= 14; s++) k.push({ transform: "translate(" + d * (1 - s / 14) + "px," + (s % 2 ? -9 : 0) + "px) rotate(" + (s == 14 ? 0 : s % 2 ? 4 : -4) + "deg)" }); m.animate(k, { duration: 2600, easing: "linear" }); }
        else m.animate([{ transform: "none" }, { transform: "scale(1.06,.9)", offset: .2 }, { transform: "translateY(-24px) scale(.96,1.06)", offset: .5 }, { transform: "scale(1.05,.93)", offset: .82 }, { transform: "none" }], { duration: 720, delay: 1500 + i * 130, easing: "ease-in-out" });
      });
    });
    var G = q(".gu"); if (G) once([G], .4, function () { G.animate([{ transform: "translateY(110%)" }, { transform: "translateY(-6%) rotate(-3deg)", offset: .6 }, { transform: "none" }], { duration: 900, easing: ease }); });
  }
  // 走路：依距離左右搖、上下踏
  function step(x) { return "translate(" + x + "px," + -Math.abs(Math.sin(x / 26)) * 9 + "px) rotate(" + Math.sin(x / 26) * 3.5 + "deg)"; }
  // 首頁：捲動時沿著柵欄走
  var F = q(".fence"), Wk = q(".wlk"); if (F) { var tick = 0, go = function () { tick = 0; var r = F.getBoundingClientRect(), t = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height))), w = F.clientWidth - Wk.clientWidth; Wk.style.transform = calm ? "translateX(" + w / 2 + "px)" : step(w * (.04 + t * .92)); }; addEventListener("scroll", function () { if (!tick) tick = requestAnimationFrame(go); }, { passive: true }); addEventListener("resize", go); Wk.addEventListener("load", go); go(); }
  // B4：故事左右捲，柳丁角色跟著走
  var st = q(".st"), tr = q(".trk"); if (st) {
    var bar = q("i", tr), man = q("img", tr), bt = all(".trail button"), on = function () { var t = st.scrollLeft / Math.max(1, st.scrollWidth - st.clientWidth), x = t * (tr.clientWidth - man.clientWidth); bar.style.transform = "scaleX(" + (x + man.clientWidth / 2) / tr.clientWidth + ")"; man.style.transform = calm ? "translateX(" + x + "px)" : step(x); bt[0].disabled = t < .01; bt[1].disabled = t > .99; };
    var by = function (d) { st.scrollBy({ left: d * (st.children[0].offsetWidth + 22), behavior: calm ? "auto" : "smooth" }); };
    bt[0].onclick = function () { by(-1); }; bt[1].onclick = function () { by(1); }; st.addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); man.addEventListener("load", on); on();
  }
  // D6：產品分類，看到哪裡就鼓到哪裡
  var cn = q(".cn"); if (cn) {
    var g = q(".goo", cn), blob = q("i", g), A = all("a", cn), box = q(".w", cn), now = null, sec = A.map(function (a) { return q(a.getAttribute("href")); });
    var mv = function (a) { A.forEach(function (x) { if (x == a) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); }); g.style.width = Math.max(A[A.length - 1].offsetLeft + A[A.length - 1].offsetWidth, box.clientWidth) + 20 + "px"; blob.style.width = a.offsetWidth + "px"; blob.style.transform = "translateX(" + a.offsetLeft + "px)"; g.classList.add("on"); if (now && box.scrollWidth > box.clientWidth) box.scrollTo({ left: a.offsetLeft - 60, behavior: calm ? "auto" : "smooth" }); now = a; };
    var spy = function () { var k = 0; sec.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < 260) k = i; }); if (A[k] != now) mv(A[k]); };
    addEventListener("scroll", spy, { passive: true }); addEventListener("resize", function () { if (now) mv(now); }); if (document.fonts) document.fonts.ready.then(function () { if (now) mv(now); }); spy();
  }
  // D10：主視覺輪播，新照片從 logo 的位置圓形展開
  var hx = q(".hx"); if (hx) {
    var S = all(".sl", hx), cap = q(".hc2 span"), B = all(".hc2 button"), c = 0, busy = false, run = !calm, seen = true, t0 = 0;
    var show = function (d) {
      if (busy) return; var a = S[c]; c = (c + d + S.length) % S.length; var n = S[c]; cap.textContent = q("img", n).alt.split("，")[0]; t0 = 0;
      var end = function () { a.classList.remove("on"); a.setAttribute("aria-hidden", "true"); n.classList.remove("up"); n.classList.add("on"); n.removeAttribute("aria-hidden"); busy = false; };
      if (calm) return end(); busy = true; n.classList.add("up"); var m = innerWidth < 701, o = m ? "50% 88%" : "19% 44%";
      q("img", n).animate([{ transform: "scale(1.12)" }, { transform: "none" }], { duration: 1500, easing: ease });
      n.animate([{ clipPath: "circle(0% at " + o + ")" }, { clipPath: "circle(125% at " + o + ")" }], { duration: 1100, easing: "cubic-bezier(.6,0,.2,1)" }).onfinish = end;
    };
    // 自己按過左右鍵，就不再自動換
    B[0].onclick = function () { run = false; show(-1); }; B[1].onclick = function () { run = false; show(1); };
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(hx);
    setInterval(function () { if (run && seen && !document.hidden && !hx.matches(":focus-within")) { if (++t0 >= 6) show(1); cap.setAttribute("aria-live", "off"); } else cap.setAttribute("aria-live", "polite"); }, 1000);
  }
})();
