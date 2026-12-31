(function () {
  var btn = document.getElementById("age-enter");
  if (!btn) return;
  btn.addEventListener("click", function () {
    if (btn.disabled) return;
    try { localStorage.setItem("lovix-age", "1"); } catch (e) {}
    var path = location.pathname;
    var lower = path.toLowerCase();
    if (!/\.[a-z0-9]+$/i.test(lower) && lower.charAt(lower.length - 1) !== "/") lower += "/";
    var target = lower + location.search + location.hash;
    var here = path + location.search + location.hash;
    var isProfile =
      lower === "/lada/" || lower.indexOf("/lada/") === 0 ||
      lower === "/moo/" || lower.indexOf("/moo/") === 0 ||
      lower === "/celyboo/" || lower.indexOf("/celyboo/") === 0 ||
      lower === "/watercherrypie/" || lower.indexOf("/watercherrypie/") === 0 ||
      lower === "/nany136/" || lower.indexOf("/nany136/") === 0 ||
      lower === "/hannahnodubs/" || lower.indexOf("/hannahnodubs/") === 0 ||
      lower === "/tesflawless/" || lower.indexOf("/tesflawless/") === 0;
    if (isProfile && target !== here) {
      location.replace(target);
      return;
    }
    document.documentElement.classList.add("age-ok");
  });
})();
