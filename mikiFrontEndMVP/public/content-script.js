console.log("🟢 Content script loaded!"); // should appear in page console

// content-script.js
chrome.runtime.sendMessage({ action: "inject_mascot" });
