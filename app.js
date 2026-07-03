if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/pwa/service-worker.js')
    .then(() => console.log("SW ativo"));
}
