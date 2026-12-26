/* Sirf ye 3 value yahan bharein. Baaki sab Google Sheet ke "Settings" tab (Key | Value) se aata hai. */
window.CONFIG = {
  SHEET_ID: "1v9IiJR22J2VQua1etx1-zV-0pCDkzC47yRpoD_ffL24",
  WEB_APP_URL: "https://script.google.com/macros/s/AKfycbxeCwf03K7cjFi2A_ZRrnsQAZm3cGPlA1fZM4Ba1NrcFQo5Tnf2-0ypRm9cowcHpZN_/exec",
  SITE_URL: "https://sirpmj.github.io/demo/"
};
(function () {
  var cfg = {};
  try { cfg = JSON.parse(localStorage.getItem("cfg_" + CONFIG.SHEET_ID) || "{}"); } catch (e) {}
  var MAP = [["डेमो समाज", "SamajName"], ["DEMO SAMAJ", "BankAccName"], ["डेमो नगर", "City"], ["9000000000", "ContactPhone"],
    ["डेमो क्षेत्र", "Region"], ["डेमोजाति", "Community"], ["डेमोदेव", "Devta"], ["डेमो भवन", "EventVenue"], ["डेमो तारीख", "EventDate"], ["डेमो पंजीकरण", "RegNo"], ["डेमो राज्य", "State"],
    ["Demo Nagar", "CityEnglish"], ["Demo Region", "RegionEnglish"], ["Demo Community", "CommunityEnglish"], ["Demo Hall", "EventVenueEnglish"]];
  function swap(s) {
    MAP.forEach(function (m) { if (cfg[m[1]] || cfg._ok) s = s.split(m[0]).join(cfg[m[1]] || ""); });
    return s;
  }
  function walk(n) {
    if (n.nodeType === 3) { var t = swap(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
    var h = n.getAttribute("href");
    if (h) { var x = h; try { x = decodeURIComponent(h); } catch (e) {} if (swap(x) !== x) n.setAttribute("href", /^tel:/.test(h) ? swap(x) : encodeURI(swap(x))); }
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  function paint() { if (document.body) walk(document.body); [].forEach.call(document.querySelectorAll("textarea,input[type=text]"), function (el) { var v = swap(el.value); if (v !== el.value) el.value = v; }); var t = swap(document.title); if (t !== document.title) document.title = t; }
  window.applyCfg = function (s) {
    if (!s || !Object.keys(s).length) return;
    var changed = !cfg._ok, stale = false;
    var had = !!cfg._ok;
    cfg._ok = 1;
    var logo = String((s || {}).LogoUrl || "").trim();
    if (logo) { try { localStorage.setItem("logo_" + CONFIG.SHEET_ID, logo); } catch (e) {} setLogo(logo); }
    MAP.forEach(function (m) { var v = String((s || {})[m[1]] || "").trim(); if (v !== (cfg[m[1]] || "")) { if (cfg[m[1]] || had) stale = true; cfg[m[1]] = v; changed = true; } });
    try { if (typeof BANK !== "undefined") [["name","BankAccName"],["bank","BankName"],["acc","BankAcc"],["ifsc","BankIFSC"],["upi","BankUPI"]].forEach(function (p) { if (s[p[1]]) BANK[p[0]] = String(s[p[1]]).trim(); }); } catch (e) {}
    if (changed) { try { localStorage.setItem("cfg_" + CONFIG.SHEET_ID, JSON.stringify(cfg)); } catch (e) {} paint(); }
    document.documentElement.style.visibility = "";
    /* Sheet mein value badli ho to page ek baar dobara load */
    if (stale) { try { var k = "rl_" + JSON.stringify(cfg); if (!sessionStorage.getItem(k)) { sessionStorage.setItem(k, "1"); location.reload(); } } catch (e) {} }
  };
  /* pehli baar Settings aane tak page chhupa (max 6 second) */
  if (!cfg._ok) { document.documentElement.style.visibility = "hidden"; setTimeout(function () { document.documentElement.style.visibility = ""; }, 6000); }
  function setLogo(u) {
    [].forEach.call(document.querySelectorAll('img[src*="Logo-"],img[src*="favicon"],link[rel*="icon"]'), function (el) { el.setAttribute(el.tagName === "LINK" ? "href" : "src", u); });
  }
  /* message, UPI link, copy aur poster image mein bhi naam badle */
  var enc0 = window.encodeURIComponent;
  window.encodeURIComponent = function (s) { return enc0(typeof s === "string" ? swap(s) : s); };
  if (window.CanvasRenderingContext2D) ["fillText", "strokeText", "measureText"].forEach(function (n) {
    var f = CanvasRenderingContext2D.prototype[n];
    CanvasRenderingContext2D.prototype[n] = function (s) { var a = [].slice.call(arguments); a[0] = swap(String(s)); return f.apply(this, a); };
  });
  if (navigator.clipboard && navigator.clipboard.writeText) {
    var wt = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = function (s) { return wt(swap(String(s))); };
  }
  /* har page khud Settings tab padh le */
  function loadSettings() {
    fetch(CONFIG.WEB_APP_URL, { method: "POST", body: JSON.stringify({ action: "readSheets", bundle: "public" }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var s = {};
        ((j.sheets || {}).Settings || []).forEach(function (r) { if (r.Key) s[String(r.Key).trim()] = String(r.Value || "").trim(); });
        window.applyCfg(s);
      }).catch(function () {});
  }
  /* print wale naye window / iframe mein bhi Sheet ke naam */
  function hook(w) {
    try {
      if (!w || w.__swapped) return w;
      w.__swapped = true;
      var d = w.document, wr = d.write.bind(d), pr = w.print.bind(w);
      d.write = function (s) { return wr(swap(String(s))); };
      w.print = function () { try { walk(w.document.body); w.document.title = swap(w.document.title); } catch (e) {} return pr(); };
    } catch (e) {}
    return w;
  }
  var fd = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "contentWindow");
  if (fd) Object.defineProperty(HTMLIFrameElement.prototype, "contentWindow", { configurable: true, get: function () { return hook(fd.get.call(this)); } });
  var open0 = window.open;
  window.open = function (u) {
    var a = [].slice.call(arguments);
    if (typeof u === "string" && /wa\.me|whatsapp/.test(u)) a[0] = u.replace(/([?&]text=)([^&]*)/, function (m, k, v) { return k + encodeURIComponent(swap(decodeURIComponent(v))); });
    return hook(open0.apply(window, a));
  };
  document.addEventListener("DOMContentLoaded", function () {
    paint();
    try { var l = localStorage.getItem("logo_" + CONFIG.SHEET_ID); if (l) setLogo(l); } catch (e) {}
    loadSettings();
    new MutationObserver(function (list) { list.forEach(function (r) { r.addedNodes.forEach(walk); if (r.type === "characterData") walk(r.target); }); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    setInterval(function () { try { if (typeof SETTINGS !== "undefined" && SETTINGS) applyCfg(SETTINGS); } catch (e) {} }, 1000);
  });
})();
