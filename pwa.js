if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
let installEvent;
const btn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; btn.hidden = false; });
btn.addEventListener('click', async () => { btn.hidden = true; await installEvent.prompt(); });
window.addEventListener('appinstalled', () => { btn.hidden = true; });
