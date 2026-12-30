import assert from "node:assert/strict";
import {
  isCrawlerBot,
  isInAppBrowser,
  getEscapeAction,
  buildAndroidIntentUrl,
  buildIosSafariUrl,
  hasExtParam,
  shouldSkipEscape,
} from "../js/escape.js";

const FB_ANDROID =
  "Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36 [FBAN/FB4A;FBAV/450.0.0.0.0;]";
const FB_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/450.0.0.0.0;FBIOS;]";
const IG_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 300.0.0.0.0";
const CHROME_DESKTOP =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
const SAFARI_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
const FB_SCRAPER = "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)";

const loc = {
  protocol: "https:",
  host: "lovix.club",
  pathname: "/lada/",
  search: "?utm_source=fb&aff_sub=abc",
  hash: "#preview",
};

// Facebook Android -> intent with Chrome package and encoded fallback (query + ext=1)
{
  const action = getEscapeAction(FB_ANDROID, loc, false);
  assert.equal(action.type, "android");
  assert.match(action.intent, /^intent:\/\/lovix\.club\/lada\//);
  assert.match(action.intent, /package=com\.android\.chrome/);
  assert.match(action.intent, /S\.browser_fallback_url=/);
  const fallbackMatch = action.intent.match(/S\.browser_fallback_url=([^;]+);end$/);
  assert.ok(fallbackMatch, "fallback param present");
  const fallback = decodeURIComponent(fallbackMatch[1]);
  assert.match(fallback, /utm_source=fb/);
  assert.match(fallback, /aff_sub=abc/);
  assert.match(fallback, /ext=1/);
  assert.match(fallback, /#preview$/);

  const intent = buildAndroidIntentUrl(loc);
  assert.equal(intent, action.intent);
}

// Facebook iOS -> x-safari-https with query + ext=1
{
  const action = getEscapeAction(FB_IOS, loc, false);
  assert.equal(action.type, "ios");
  assert.equal(
    action.safariUrl,
    "x-safari-https://lovix.club/lada/?utm_source=fb&aff_sub=abc&ext=1#preview"
  );
  assert.equal(buildIosSafariUrl(loc), action.safariUrl);
}

// Instagram iOS -> x-safari-https
{
  const action = getEscapeAction(IG_IOS, loc, false);
  assert.equal(action.type, "ios");
  assert.match(action.safariUrl, /^x-safari-https:\/\/lovix\.club\/lada\//);
  assert.match(action.safariUrl, /ext=1/);
}

// Normal Chrome desktop / Safari iOS -> no action
{
  assert.deepEqual(getEscapeAction(CHROME_DESKTOP, loc, false), { type: "none" });
  assert.deepEqual(getEscapeAction(SAFARI_IOS, loc, false), { type: "none" });
}

// facebookexternalhit -> no action
{
  assert.ok(isCrawlerBot(FB_SCRAPER));
  assert.deepEqual(getEscapeAction(FB_SCRAPER, loc, false), { type: "none" });
}

// URL already with ext=1 -> no action
{
  const withExt = { ...loc, search: "?utm_source=fb&ext=1" };
  assert.ok(hasExtParam(withExt.search));
  assert.ok(shouldSkipEscape(withExt.search, false));
  assert.deepEqual(getEscapeAction(FB_ANDROID, withExt, false), { type: "none" });
}

// In-app detection sanity
assert.ok(isInAppBrowser(FB_ANDROID));
assert.ok(isInAppBrowser(FB_IOS));
assert.ok(!isInAppBrowser(CHROME_DESKTOP));

console.log("escape.test.mjs: all assertions passed");