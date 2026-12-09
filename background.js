async function updateBadge() {
  const { enabled = true } = await chrome.storage.local.get("enabled");
  chrome.action.setBadgeText({ text: enabled ? "ON" : "OFF" });
  chrome.action.setBadgeBackgroundColor({ color: enabled ? "#15803d" : "#6b7280" });
}

// Clicking on the tool's icon activates or deactivates it.
chrome.action.onClicked.addListener(async () => {
  const { enabled = true } = await chrome.storage.local.get("enabled");
  await chrome.storage.local.set({ enabled: !enabled });
  updateBadge();
});

updateBadge();

let creating;
async function ensureOffscreen() {
  const open = await chrome.runtime.getContexts({ contextTypes: ["OFFSCREEN_DOCUMENT"] });
  if (open.length) return;
  creating ??= chrome.offscreen
    .createDocument({
      url: "offscreen.html",
      reasons: ["DOM_PARSER"],
      justification: "Read local files to detect changes",
    })
    .finally(() => (creating = null));
  await creating;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== "read-file") return;
  ensureOffscreen()
    .then(() => chrome.runtime.sendMessage({ type: "offscreen-read", url: msg.url }))
    .then(sendResponse)
    .catch(() => sendResponse(null));
  return true;
});
