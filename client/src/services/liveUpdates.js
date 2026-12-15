// CRA hashes the production entry points. Check the deployed manifest on
// return to the tab and once a minute while visible. Dev uses hot reload.
export function watchDeployment() {
  const base = new URL("./", document.baseURI);
  const entry = /\/static\/(?:js|css)\/main\.[a-f0-9]+\.(?:js|css)$/;
  const loaded = Array.from(
    document.querySelectorAll('script[src],link[rel="stylesheet"]'),
    (el) => el.src || el.href,
  ).filter((url) => entry.test(url));
  if (!loaded.length) return;
  let busy = false;
  const idle = () =>
    !document.hidden &&
    navigator.onLine &&
    !document.querySelector(
      'form[data-draft="true"],dialog[open],input:focus,textarea:focus',
    );
  async function check() {
    if (busy || !idle()) return;
    busy = true;
    try {
      const manifest = new URL("asset-manifest.json", base);
      manifest.searchParams.set("v", String(Math.floor(Date.now() / 60000)));
      const response = await fetch(manifest, {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return;
      const { files } = await response.json();
      const targets = ["main.js", "main.css"].map(
        (key) => new URL(files[key], base),
      );
      if (
        targets.some(
          (url) => url.origin !== location.origin || !entry.test(url.pathname),
        )
      )
        return;
      if (targets.every((url) => loaded.includes(url.href))) return;
      const next = targets.map((url) => url.href).join("|");
      const key = "portfolio:last-update";
      if (sessionStorage.getItem(key) === next) return;
      // Avoid a reload during partial uploads or when the host serves stale HTML.
      const page = await fetch(base, {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (!page.ok) return;
      const html = await page.text();
      if (!targets.every((url) => html.includes(url.pathname.split("/").pop())))
        return;
      const available = await Promise.all(
        targets.map((url) =>
          fetch(url, {
            method: "HEAD",
            cache: "no-store",
            signal: AbortSignal.timeout(10000),
          }),
        ),
      );
      if (
        !idle() ||
        available.some(
          (r) => !r.ok || r.headers.get("content-type")?.includes("text/html"),
        )
      )
        return;
      sessionStorage.setItem(key, next);
      window.location.reload();
    } catch {
      // Keep the current app usable if offline, storage is blocked, or a deploy is incomplete.
    } finally {
      busy = false;
    }
  }
  window.setInterval(check, 60000);
  document.addEventListener("visibilitychange", check);
  window.addEventListener("online", check);
  check();
}
