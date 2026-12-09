chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== "offscreen-read") return;
  const xhr = new XMLHttpRequest();
  xhr.onload = () => sendResponse(xhr.responseText);
  xhr.onerror = () => sendResponse(null);
  xhr.open("GET", msg.url);
  xhr.send();
  return true;
});
