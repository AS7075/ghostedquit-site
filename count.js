// Counts visits with GoatCounter: no cookies, nothing stored in the browser, no outside code.
// Needs a GoatCounter site with this code: https://www.goatcounter.com/signup
// If you change what is sent here, update privacy.html too.
const COUNTER = "https://ghostedquit.goatcounter.com/count";

function count(path, isEvent) {
  // Only count the live site, not previews.
  if (location.hostname !== "ghostedquit.com") return;
  const params = new URLSearchParams({ p: path, t: document.title, r: document.referrer });
  params.set("s", [screen.width, screen.height, window.devicePixelRatio || 1].join(","));
  if (isEvent) params.set("e", "true");

  // Keep campaign tags such as ?utm_source=tiktok, and nothing else from the address.
  const tags = new URLSearchParams();
  for (const [name, value] of new URLSearchParams(location.search)) {
    if (name.startsWith("utm_")) tags.set(name, value);
  }
  if (tags.size) params.set("q", tags.toString());

  new Image().src = COUNTER + "?" + params;
}

count(location.pathname.replace(/index\.html$/, "").replace(/\.html$/, ""));
