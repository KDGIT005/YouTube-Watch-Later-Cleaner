document.getElementById("cleanBtn").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (tab.url.includes("youtube.com/playlist?list=WL")) {
    document.getElementById("status").innerText = "Cleaning started...";
    
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: cleanWatchLater,
    });
  } else {
    document.getElementById("status").innerText = "Error: Open Watch Later Page first!";
  }
});

function cleanWatchLater() {
  console.log("Watch Later Cleaner Started...");
  
  const interval = setInterval(() => {
    // 3-dots menu button dhoondho
    let menuButton = document.querySelector('ytd-playlist-video-renderer button[aria-label="Action menu"]');

    if (menuButton) {
      menuButton.click();
      
      // Dropdown khulne ka wait karo
      setTimeout(() => {
        let items = document.querySelectorAll('ytd-menu-service-item-renderer');
        for (let item of items) {
          // 'Remove' option dhoond ke click karo
          if (item.innerText.includes("Remove from Watch Later") || item.innerText.includes("Remove from")) {
            item.click();
            console.log("Video removed.");
            break; 
          }
        }
      }, 500); 
    } else {
      console.log("No more videos found visible. Scroll down or done.");
    }
  }, 1500); // 1.5 second delay safety ke liye
}