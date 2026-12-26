/* Sirf ye 3 value yahan bharein. Baaki sab Google Sheet ke "Settings" tab (Key | Value) se aata hai. */
window.CONFIG = {
  SHEET_ID: "1v9IiJR22J2VQua1etx1-zV-0pCDkzC47yRpoD_ffL24",
  WEB_APP_URL: "https://script.google.com/macros/s/AKfycbxeCwf03K7cjFi2A_ZRrnsQAZm3cGPlA1fZM4Ba1NrcFQo5Tnf2-0ypRm9cowcHpZN_/exec",
  SITE_URL: "https://sirpmj.github.io/demo/"
};
(function () {
  var cfg = {};
  try { cfg = JSON.parse(localStorage.getItem("cfg_" + CONFIG.SHEET_ID) || "{}"); } catch (e) {}
  var MAP = [["डेमो समाज", "SamajName"], ["DEMO SAMAJ", "BankAccName"], ["डेमो नगर", "City"], ["9000000000", "ContactPhone"]];
  function swap(s) {
    MAP.forEach(function (m) { if (cfg[m[1]]) s = s.split(m[0]).join(cfg[m[1]]); });
    return s;
  }
  function walk(n) {
    if (n.nodeType === 3) { var t = swap(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
    var h = n.getAttribute("href");
    if (h) { var x = h; try { x = decodeURIComponent(h); } catch (e) {} if (swap(x) !== x) n.setAttribute("href", /^tel:/.test(h) ? swap(x) : encodeURI(swap(x))); }
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  function paint() { if (document.body) walk(document.body); var t = swap(document.title); if (t !== document.title) document.title = t; }
  window.applyCfg = function (s) {
    var changed = false;
    MAP.forEach(function (m) { var v = String((s || {})[m[1]] || "").trim(); if (v && v !== cfg[m[1]]) { cfg[m[1]] = v; changed = true; } });
    try { if (typeof BANK !== "undefined") [["name","BankAccName"],["bank","BankName"],["acc","BankAcc"],["ifsc","BankIFSC"],["upi","BankUPI"]].forEach(function (p) { if (s[p[1]]) BANK[p[0]] = String(s[p[1]]).trim(); }); } catch (e) {}
    if (changed) { try { localStorage.setItem("cfg_" + CONFIG.SHEET_ID, JSON.stringify(cfg)); } catch (e) {} paint(); }
  };
  /* WhatsApp message mein bhi naam badle */
  var open0 = window.open;
  window.open = function (u) {
    var a = [].slice.call(arguments);
    if (typeof u === "string" && /wa\.me|whatsapp/.test(u)) a[0] = u.replace(/([?&]text=)([^&]*)/, function (m, k, v) { return k + encodeURIComponent(swap(decodeURIComponent(v))); });
    return open0.apply(window, a);
  };
  document.addEventListener("DOMContentLoaded", function () {
    paint();
    new MutationObserver(function (list) { list.forEach(function (r) { r.addedNodes.forEach(walk); if (r.type === "characterData") walk(r.target); }); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    setInterval(function () { try { if (typeof SETTINGS !== "undefined" && SETTINGS) applyCfg(SETTINGS); } catch (e) {} }, 1000);
  });
})();
