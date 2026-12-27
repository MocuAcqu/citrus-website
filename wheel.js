/* 首頁展廳輪盤。系列名稱、代表產品、圖片改這裡。 */
(function () {
  var L = [
    { t: "特色", p: "巴斯克乳酪蛋糕", img: "s-special", go: "special", full: "特色產品" },
    { t: "吐司", p: "蜂蜜吐司", img: "s-toast", go: "toast", full: "吐司系列" },
    { t: "餐包", p: "蜂蜜蔓越莓餐包", img: "s-bun", go: "bun", full: "餐包系列" },
    { t: "歐包", p: "蒜香軟法", img: "s-euro", go: "euro", full: "歐包系列" },
    { t: "經典", p: "菠蘿麵包", img: "s-classic", go: "classic", full: "經典麵包" },
    { t: "飲料", p: "精品義式咖啡", img: "s-drink", go: "drink", full: "飲料" }
  ];
  var q = function (s) { return document.querySelector(s); }, r = q(".rg"); if (!r) return;
  var n = L.length, F = [].slice.call(r.children), bn = q(".bn"), nm = q(".cp>p a"), pill = q(".tabs i"), T = [].slice.call(document.querySelectorAll(".tabs button"));
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches, M = matchMedia("(max-width:700px)"), a = 0, g = 0, x = null, idle = 0, cur = -1, run = !calm, seen = true, last = 0;
  function show(c) {
    var s = L[c]; cur = c;
    bn.innerHTML = ""; s.t.split("").forEach(function (w, i) { var e = document.createElement("span"); e.textContent = w; bn.appendChild(e); if (!calm && last) e.animate([{ transform: "translateY(26%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 620, delay: i * 70, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); });
    nm.textContent = s.p; nm.setAttribute("aria-label", s.p + "，看" + s.full); nm.href = "products.html#" + s.go;
    T.forEach(function (b, i) { b.setAttribute("aria-pressed", i == c); }); move();
  }
  function move() { var b = T[Math.max(0, cur)]; pill.style.width = b.offsetWidth + "px"; pill.style.transform = "translateX(" + b.offsetLeft + "px)"; }
  function put() {
    var m = M.matches;
    F.forEach(function (f, i) { var d = ((i - a) % n + n) % n; if (d > n / 2) d -= n; var t = d / n * Math.PI * 2, z = (Math.cos(t) + 1) / 2;
      f.style.transform = "translate(" + Math.sin(t) * (m ? 300 : Math.min(620, innerWidth * .43)) + "px," + (-70 + z * 70) + "px) scale(" + (.2 + z * .84) * (m ? .74 : 1) + ")"; f.style.zIndex = Math.round(z * 100); f.style.opacity = z < .12 ? 0 : .25 + z * .75; });
    var c = ((Math.round(a) % n) + n) % n; if (c != cur) show(c);
  }
  function go(d) { g = Math.round(g) + d; idle = 0; if (calm) { a = g; put(); } }
  function to(i) { var d = ((i - Math.round(g)) % n + n) % n; if (d > n / 2) d -= n; go(d); }
  T.forEach(function (b, i) { b.onclick = function () { run = false; to(i); }; });
  r.onkeydown = function (e) { if (e.key == "ArrowLeft") { run = false; go(-1); } if (e.key == "ArrowRight") { run = false; go(1); } };
  r.onpointerdown = function (e) { run = false; x = e.clientX; r.setPointerCapture(e.pointerId); };
  r.onpointermove = function (e) { if (x === null) return; g -= (e.clientX - x) / (M.matches ? 150 : 260); x = e.clientX; idle = 0; if (calm) { a = g; put(); } };
  r.onpointerup = r.onpointercancel = function () { x = null; g = Math.round(g); if (calm) { a = g; put(); } };
  addEventListener("resize", function () { put(); move(); }); if (document.fonts) document.fonts.ready.then(move);
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(q(".sh"));
  put(); last = 1; var l = 0;
  function loop(t) { var d = Math.min(50, t - l); l = t; if (seen) { idle += d; if (run && idle > 3600 && x === null && !q(".cp").matches(":focus-within")) { g = Math.round(g) + 1; idle = 0; } if (Math.abs(g - a) > .0005) { a += calm ? g - a : (g - a) * (1 - Math.exp(-d / 210)); put(); } } requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
})();
