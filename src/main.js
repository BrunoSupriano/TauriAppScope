const { getCurrentWindow } = window.__TAURI__.window;
const appWindow = getCurrentWindow();

document.addEventListener('DOMContentLoaded', () => {
  // Window Controls
  document.getElementById('titlebar-minimize').addEventListener('click', () => {
    appWindow.minimize();
  });
  document.getElementById('titlebar-maximize').addEventListener('click', () => {
    appWindow.toggleMaximize();
  });
  document.getElementById('titlebar-close').addEventListener('click', () => {
    appWindow.close();
  });

  const openBtn = document.getElementById('openPopupBtn');
  const closeBtn = document.getElementById('closePopupBtn');
  const overlay = document.getElementById('popupOverlay');

  // Open Popup
  openBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
    // Force reflow to enable transition if removing 'display: none'
    // But we are using visibility/opacity, so just adding the class is enough
    overlay.classList.add('visible');
  });

  // Close Popup
  const closePopup = () => {
    overlay.classList.remove('visible');
    // Wait for transition to finish before hiding if needed, 
    // but CSS visibility handles it well with the transition delay on hidden
  };

  closeBtn.addEventListener('click', closePopup);

  // Close on outside click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closePopup();
    }
  });
});
