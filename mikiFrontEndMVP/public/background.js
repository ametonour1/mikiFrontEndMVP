chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log("Service worker received message:", msg, sender);

  if (msg.action === "inject_mascot") {
    chrome.scripting.executeScript({
      target: { tabId: sender.tab.id },
      files: ["inject.js"]
    })
    .then(() => console.log("🟢 Injected mascot!"))
    .catch((err) => console.error("❌ Injection failed:", err));
  }
});