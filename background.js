chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "saveWord",
    title: "Learn Later",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "saveWord" && info.selectionText) {
    const selectedText = info.selectionText.trim();
    const iconUrl = chrome.runtime.getURL("icon.png");

    chrome.storage.local.get(["selectedText"], (result) => {
      const previousSelections = result.selectedText || [];

      if (previousSelections.includes(selectedText)) {
        chrome.notifications.create({
          type: "basic",
          iconUrl,
          title: "Learn Later - Word Already Exists",
          message: `"${selectedText}" is already in your list.`
        });
        return;
      }

      if (previousSelections.length >= 50) {
        chrome.notifications.create({
          type: "basic",
          iconUrl,
          title: "Learn Later - List Full",
          message: "You have 50 words. Please clear some words to save more."
        });
        return;
      }

      const updatedSelections = [...previousSelections, selectedText];

      chrome.storage.local.set({ selectedText: updatedSelections }).then(() => {
        chrome.notifications.create({
          type: "basic",
          iconUrl,
          title: "Learn Later - Word Saved",
          message: `"${selectedText}" added to your learning list.`
        });
      });
    });
  }
});
