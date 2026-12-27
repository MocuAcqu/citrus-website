/* 畫面產生與互動。平常不用改這個檔案。 */
var Site = (function (D) {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var W = "一二三四五六日", price = function (p) { return p ? "NT$" + p : "價格請洽店家"; };
  var T = { T: ["僅限外帶", "13:00 到 17:00"], O: ["營業取貨", "15:00 到 18:00"], P: ["備料日", "不對外營業"], S: ["外派教學", "不對外營業"], E: ["教學", "不對外營業"], R: ["休息", ""], N: ["製作牛軋糖", ""] };
  var P = { T: "bread", O: "bread", P: "bowl", S: "whisk", E: "whisk", R: "star", N: "bowl" };
  var iso = function (d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
  var code = function (d) { var k = iso(d), m = D.months[k.slice(0, 7)]; return m ? m.split(" ")[d.getDate() - 1] || "" : null; };
  function products() {
    return D.products.map(function (g) {
      return '<section class="cat" id="' + g.id + '" aria-labelledby="h-' + g.id + '"><div class="ch"><h2 id="h-' + g.id + '">' + esc(g.name) + "</h2><p>" + esc(g.note) + '</p></div><ul class="ps' + (g.id == "special" ? " big" : "") + '">' + g.items.map(function (i) {
        return '<li><img src="img/' + i.img + '.webp" width="760" height="494" loading="lazy" alt="' + esc(i.n) + '"><h3>' + esc(i.n) + '</h3><p class="pr">' + price(i.p) + "</p><p>" + esc(i.d) + "</p><details><summary>看成分</summary><p>" + (i.c ? esc(i.c) : "成分請用 LINE 詢問。") + "</p></details></li>";
      }).join("") + "</ul></section>";
    }).join("");
  }
  function drinks() { return D.drinks.map(function (d) { return "<li><span><b>" + esc(d[0]) + "</b>" + esc(d[1]) + "</span><span>" + (d[2] ? "NT$" + d[2] : "洽店家") + "</span></li>"; }).join(""); }
  function week(now) {
    var mon = null, live = false;
    if (now) { mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7); live = [0, 1, 2, 3, 4, 5, 6].every(function (i) { return code(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i)) !== null; }); }
    return [0, 1, 2, 3, 4, 5, 6].map(function (i) {
      var d = mon && new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i), c = live ? code(d) : D.week[W[i]], m = c.replace("N", ""), t = T[m], today = now && d.getDate() == now.getDate(), open = /[TO]/.test(m);
      return '<li class="' + (open ? "on" : "") + (today ? " now" : "") + '"' + (today ? ' aria-current="date"' : "") + '><img src="img/i-' + (P[m] || "star") + '.webp" alt=""><b>週' + W[i] + (today ? "<small>今天</small>" : "") + "</b><span><span>" + t[0] + "</span>" + (t[1] && open ? "<span>" + t[1] + "</span>" : "") + (i == 3 && open ? "<span>麵包 16:00 起取貨</span>" : "") + "</span></li>";
    }).join("");
  }
  function month(k) {
    var y = +k.slice(0, 4), m = +k.slice(5), a = D.months[k].split(" "), pad = (new Date(y, m - 1, 1).getDay() + 6) % 7, h = "";
    for (var i = 0; i < pad; i++) h += '<li class="x" aria-hidden="true"></li>';
    a.forEach(function (c, i) { var key = k + "-" + ("0" + (i + 1)).slice(-2), w = W[(pad + i) % 7]; h += '<li><b><span class="vh">' + m + " 月 </span>" + (i + 1) + '<span class="wd">週' + w + "</span></b>" + (D.notes[key] ? "<em>" + D.notes[key] + "</em>" : "") + c.split("").map(function (z) { return '<i class="k' + z + '">' + T[z][0] + "</i>"; }).join("") + "</li>"; });
    return '<details class="mo" open id="m' + k + '"><summary><h3>' + y + " 年 " + m + ' 月</h3></summary><div class="wh" aria-hidden="true">' + W.split("").map(function (w) { return "<span>" + w + "</span>"; }).join("") + "</div><ol>" + h + "</ol></details>";
  }
  function months() { return Object.keys(D.months).map(month).join(""); }
  function boot() {
    var put = function (id, h) { var e = document.getElementById(id); if (e) e.innerHTML = h; };
    put("products", products()); put("drinks", drinks()); put("week", week(new Date())); put("months", months());
    // 手機只先展開這個月（或最近的一個月），其他月份點了再開
    if (matchMedia("(max-width:700px)").matches) { var ms = [].slice.call(document.querySelectorAll(".mo")), cur = "m" + iso(new Date()).slice(0, 7), pick = ms.filter(function (e) { return e.id >= cur; })[0] || ms[ms.length - 1]; ms.forEach(function (e) { e.open = e == pick; }); }
    var b = document.querySelector(".mb"), n = document.getElementById("nav");
    if (b) { b.onclick = function () { var o = b.getAttribute("aria-expanded") != "true"; b.setAttribute("aria-expanded", o); n.classList.toggle("open", o); }; document.addEventListener("keydown", function (e) { if (e.key == "Escape" && n.classList.contains("open")) { b.click(); b.focus(); } }); }
  }
  return { products: products, drinks: drinks, week: week, months: months, boot: boot };
})(CITRUS);
if (typeof document != "undefined") Site.boot();
