let reloadInterval;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.command === 'start') {
    const interval = message.interval;
    if (reloadInterval) {
      clearInterval(reloadInterval);
    }
    reloadInterval = setInterval(() => {
      chrome.tabs.reload();
    }, interval);
  } else if (message.command === 'stop') {
    if (reloadInterval) {
      clearInterval(reloadInterval);
      reloadInterval = null;
    }
  }
});