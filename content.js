// يفحص ملفات الصفحة كل ثانية، ويعمل ريلود فقط إذا تغير محتواها
const isFile = location.protocol === "file:";
const seen = new Map();

async function read(url) {
  // ملفات file:// لا يمكن قراءتها من الصفحة، فنطلبها من الأداة
  if (isFile) return chrome.runtime.sendMessage({ type: "read-file", url });
  const res = await fetch(url, { cache: "no-store" });
  return res.ok ? res.text() : null;
}

function watchedUrls() {
  const urls = new Set([location.href.split("#")[0]]);
  document
    .querySelectorAll('script[src], link[rel="stylesheet"][href]')
    .forEach((el) => {
      const u = new URL(el.src || el.href);
      const local = isFile ? u.protocol === "file:" : u.origin === location.origin;
      if (local) urls.add(u.href);
    });
  return urls;
}

async function check() {
  try {
    const { enabled = true } = await chrome.storage.local.get("enabled");
    if (enabled && !document.hidden) {
      for (const url of watchedUrls()) {
        const text = await read(url);
        if (text == null) continue;
        if (seen.has(url) && seen.get(url) !== text) return location.reload();
        seen.set(url, text);
      }
    }
  } catch (e) {
    // السيرفر طافي مؤقتاً: نحاول مرة ثانية
  }
  setTimeout(check, 1000);
}

check();
