// Guarda a página inteira no celular. A montagem preenche a versão e a lista de arquivos.
const CAIXA = 'visita-5e809ca69679';
const ARQUIVOS = ["assets/index-BoPHlT--.js","assets/index-C76L8lff.css","assets/web-BI7VNQ_R.js","assets/web-BNWJS_Z9.js","assets/web-D8jcth2m.js","icone-180.png","icone-192.png","icone-512.png","index.html","manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CAIXA).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith('visita-') && n !== CAIXA).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('message', (e) => {
  if (e.data === 'trocar') void self.skipWaiting();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const procurado = e.request.mode === 'navigate' ? 'index.html' : e.request;
  e.respondWith(
    caches.open(CAIXA).then(async (c) => (await c.match(procurado, { ignoreSearch: true })) ?? fetch(e.request)),
  );
});
