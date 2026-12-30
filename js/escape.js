/**
 * In-app browser escape (Facebook, Instagram, TikTok, Threads, etc.).
 * Load early in <head> on model/funnel pages: <script type="module" src="/js/escape.js"></script>
 * Tests import exported helpers from this file (Node + browser ES module).
 */

export const SESSION_EXT_KEY = "lovix-escape-ext";
export const SESSION_IOS_TRIED_KEY = "lovix-escape-ios-tried";
export const SESSION_DISMISS_KEY = "lovix-escape-dismissed";

export function isCrawlerBot(ua) {
  if (!ua) return false;
  var u = ua.toLowerCase();
  if (u.indexOf("facebookexternalhit") !== -1) return true;
  if (u.indexOf("facebot") !== -1) return true;
  if (u.indexOf("twitterbot") !== -1) return true;
  if (u.indexOf("googlebot") !== -1) return true;
  if (u.indexOf("bingbot") !== -1) return true;
  if (/\bbot\b/.test(u) || /\bcrawler\b/.test(u) || /\bspider\b/.test(u)) return true;
  return false;
}

export function isInAppBrowser(ua) {
  if (!ua) return false;
  return /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Messenger|musical_ly|TikTok|BytedanceWebview|Barcelona/i.test(ua);
}

export function isAndroidUa(ua) {
  return /Android/i.test(ua);
}

export function isIosUa(ua) {
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  return /\bCPU (?:iPhone )?OS\b/i.test(ua) && /like Mac OS X/i.test(ua);
}

export function hasExtParam(search) {
  var q = search || "";
  if (q.charAt(0) === "?") q = q.slice(1);
  var params = new URLSearchParams(q);
  return params.get("ext") === "1";
}

export function shouldSkipEscape(search, sessionExtFlag) {
  if (sessionExtFlag) return true;
  return hasExtParam(search);
}

/** @param {{ href?: string, protocol?: string, host?: string, pathname?: string, search?: string, hash?: string }} loc */
export function toAbsoluteUrl(loc) {
  if (loc.href) return new URL(loc.href);
  var proto = loc.protocol || "https:";
  var host = loc.host || "lovix.club";
  return new URL(loc.pathname + (loc.search || "") + (loc.hash || ""), proto + "//" + host);
}

/** Full https URL with ext=1 on the query; hash preserved. */
export function buildHttpsUrlWithExt(loc) {
  var url = toAbsoluteUrl(loc);
  url.protocol = "https:";
  if (url.searchParams.get("ext") !== "1") url.searchParams.set("ext", "1");
  return url.href;
}

export function buildAndroidIntentUrl(loc) {
  var httpsUrl = buildHttpsUrlWithExt(loc);
  var url = new URL(httpsUrl);
  var pathQuery = url.pathname + url.search;
  return (
    "intent://" +
    url.host +
    pathQuery +
    "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" +
    encodeURIComponent(httpsUrl) +
    ";end"
  );
}

export function buildIosSafariUrl(loc) {
  var httpsUrl = buildHttpsUrlWithExt(loc);
  var url = new URL(httpsUrl);
  return "x-safari-https://" + url.host + url.pathname + url.search + url.hash;
}

/**
 * @param {string} ua
 * @param {{ href?: string, protocol?: string, host?: string, pathname?: string, search?: string, hash?: string }} loc
 * @param {boolean} sessionExtFlag
 * @returns {{ type: 'none' } | { type: 'android', intent: string, httpsUrl: string } | { type: 'ios', safariUrl: string, httpsUrl: string }}
 */
export function getEscapeAction(ua, loc, sessionExtFlag) {
  if (isCrawlerBot(ua)) return { type: "none" };
  if (shouldSkipEscape(loc.search || "", sessionExtFlag)) return { type: "none" };
  if (!isInAppBrowser(ua)) return { type: "none" };
  if (isAndroidUa(ua)) {
    return {
      type: "android",
      intent: buildAndroidIntentUrl(loc),
      httpsUrl: buildHttpsUrlWithExt(loc),
    };
  }
  if (isIosUa(ua)) {
    return {
      type: "ios",
      safariUrl: buildIosSafariUrl(loc),
      httpsUrl: buildHttpsUrlWithExt(loc),
    };
  }
  return { type: "none" };
}

function readSessionFlag(storage, key) {
  try {
    return storage.getItem(key) === "1";
  } catch (e) {
    return false;
  }
}

function writeSessionFlag(storage, key) {
  try {
    storage.setItem(key, "1");
  } catch (e) {}
}

function injectOverlayStyles(doc) {
  if (doc.getElementById("lovix-escape-styles")) return;
  var style = doc.createElement("style");
  style.id = "lovix-escape-styles";
  style.textContent =
    "#lovix-escape-overlay{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:1.25rem;background:rgba(9,6,15,.88);font-family:system-ui,-apple-system,sans-serif}" +
    "#lovix-escape-overlay .lovix-escape-card{max-width:22rem;width:100%;background:#16101f;color:#f4eef8;border-radius:12px;padding:1.25rem 1.35rem;box-shadow:0 12px 40px rgba(0,0,0,.45)}" +
    "#lovix-escape-overlay h2{margin:0 0 .65rem;font-size:1.1rem;font-weight:600}" +
    "#lovix-escape-overlay p{margin:0 0 1rem;font-size:.95rem;line-height:1.45;opacity:.92}" +
    "#lovix-escape-overlay .lovix-escape-actions{display:flex;flex-direction:column;gap:.5rem}" +
    "#lovix-escape-overlay button{font:inherit;border-radius:8px;padding:.65rem 1rem;cursor:pointer;border:none}" +
    "#lovix-escape-overlay .lovix-escape-primary{background:#e879f9;color:#1a0a1f;font-weight:600}" +
    "#lovix-escape-overlay .lovix-escape-secondary{background:transparent;color:#f4eef8;border:1px solid rgba(244,238,248,.35)}" +
    "#lovix-escape-overlay .lovix-escape-ghost{background:transparent;color:rgba(244,238,248,.75);text-decoration:underline}";
  doc.head.appendChild(style);
}

function showIosOverlay(win, httpsUrl) {
  var doc = win.document;
  if (doc.getElementById("lovix-escape-overlay")) return;
  injectOverlayStyles(doc);

  var root = doc.createElement("div");
  root.id = "lovix-escape-overlay";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-labelledby", "lovix-escape-title");

  var card = doc.createElement("div");
  card.className = "lovix-escape-card";

  var title = doc.createElement("h2");
  title.id = "lovix-escape-title";
  title.textContent = "Open in your browser";

  var msg = doc.createElement("p");
  msg.textContent = "Tap ⋯ and choose Open in browser to continue.";

  var actions = doc.createElement("div");
  actions.className = "lovix-escape-actions";

  function dismiss() {
    writeSessionFlag(win.sessionStorage, SESSION_DISMISS_KEY);
    if (root.parentNode) root.parentNode.removeChild(root);
  }

  var copyBtn = doc.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "lovix-escape-primary";
  copyBtn.textContent = "Copy link";
  copyBtn.addEventListener("click", function () {
    function done(ok) {
      copyBtn.textContent = ok ? "Link copied" : "Copy failed — select below";
    }
    if (win.navigator.clipboard && win.navigator.clipboard.writeText) {
      win.navigator.clipboard.writeText(httpsUrl).then(function () { done(true); }).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      try {
        var ta = doc.createElement("textarea");
        ta.value = httpsUrl;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        doc.body.appendChild(ta);
        ta.select();
        var ok = doc.execCommand("copy");
        doc.body.removeChild(ta);
        done(ok);
      } catch (e) {
        done(false);
      }
    }
  });

  var continueBtn = doc.createElement("button");
  continueBtn.type = "button";
  continueBtn.className = "lovix-escape-ghost";
  continueBtn.textContent = "Continue here";
  continueBtn.addEventListener("click", dismiss);

  actions.appendChild(copyBtn);
  actions.appendChild(continueBtn);
  card.appendChild(title);
  card.appendChild(msg);
  card.appendChild(actions);
  root.appendChild(card);
  doc.body.appendChild(root);
  copyBtn.focus();
}

export function runEscape(win) {
  if (!win || !win.navigator || !win.location) return;

  var ua = win.navigator.userAgent || "";
  var sessionExt = readSessionFlag(win.sessionStorage, SESSION_EXT_KEY);
  var action = getEscapeAction(ua, win.location, sessionExt);
  if (action.type === "none") return;

  writeSessionFlag(win.sessionStorage, SESSION_EXT_KEY);

  if (action.type === "android") {
    win.location.href = action.intent;
    return;
  }

  if (action.type === "ios") {
    if (readSessionFlag(win.sessionStorage, SESSION_DISMISS_KEY)) return;
    var iosTried = readSessionFlag(win.sessionStorage, SESSION_IOS_TRIED_KEY);
    if (!iosTried) {
      writeSessionFlag(win.sessionStorage, SESSION_IOS_TRIED_KEY);
      win.location.href = action.safariUrl;
    }
    win.setTimeout(function () {
      if (win.document.visibilityState === "visible" && !win.document.hidden) {
        showIosOverlay(win, action.httpsUrl);
      }
    }, 1500);
  }
}

if (typeof window !== "undefined") {
  runEscape(window);
}