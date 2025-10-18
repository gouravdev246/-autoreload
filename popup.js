document.getElementById('start').addEventListener('click', () => {
    const interval = document.getElementById('interval').value;
    if (interval && interval > 0) {
      chrome.runtime.sendMessage({ command: 'start', interval: interval * 1000 });
    } else {
      alert('Please enter a valid interval in seconds.');
    }
  });
  
  document.getElementById('stop').addEventListener('click', () => {
    chrome.runtime.sendMessage({ command: 'stop' });
  });
  