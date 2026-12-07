/* Service worker – lecture hors ligne (généré automatiquement) */
const CACHE = 'usul3-8d91eb0e86';
const FILES = [
"./",
"01-introduction.html",
"02-quatre-questions.html",
"03-trois-questions.html",
"04-hanifiyya.html",
"05-premier-fondement.html",
"06-formes-adoration.html",
"07-deuxieme-fondement.html",
"08-degre-iman.html",
"09-degre-ihsan.html",
"10-troisieme-fondement.html",
"11-medine-resurrection-messagers.html",
"12-taghout.html",
"assets/app.js",
"assets/icons/icon-180.png",
"assets/icons/icon-192.png",
"assets/icons/icon-32.png",
"assets/icons/icon-512.png",
"assets/icons/logo.svg",
"assets/icons/maskable-192.png",
"assets/icons/maskable-512.png",
"assets/style.css",
"fonts/amiri-arabic-400-italic.woff2",
"fonts/amiri-arabic-400-normal.woff2",
"fonts/amiri-arabic-700-normal.woff2",
"fonts/amiri-latin-400-italic.woff2",
"fonts/amiri-latin-400-normal.woff2",
"fonts/amiri-latin-700-normal.woff2",
"fonts/amiri-latin-ext-400-italic.woff2",
"fonts/amiri-latin-ext-400-normal.woff2",
"fonts/amiri-latin-ext-700-normal.woff2",
"fonts/amiri-quran-arabic-400-normal.woff2",
"fonts/amiri-quran-latin-400-normal.woff2",
"fonts/cormorant-garamond-latin-500-normal.woff2",
"fonts/cormorant-garamond-latin-600-normal.woff2",
"fonts/cormorant-garamond-latin-700-normal.woff2",
"fonts/cormorant-garamond-latin-ext-500-normal.woff2",
"fonts/cormorant-garamond-latin-ext-600-normal.woff2",
"fonts/cormorant-garamond-latin-ext-700-normal.woff2",
"fonts/fonts.css",
"fonts/ibm-plex-sans-latin-400-normal.woff2",
"fonts/ibm-plex-sans-latin-500-normal.woff2",
"fonts/ibm-plex-sans-latin-600-normal.woff2",
"fonts/ibm-plex-sans-latin-ext-400-normal.woff2",
"fonts/ibm-plex-sans-latin-ext-500-normal.woff2",
"fonts/ibm-plex-sans-latin-ext-600-normal.woff2",
"fonts/literata-latin-ext-opsz-italic.woff2",
"fonts/literata-latin-ext-opsz-normal.woff2",
"fonts/literata-latin-opsz-italic.woff2",
"fonts/literata-latin-opsz-normal.woff2",
"index.html",
"manifest.webmanifest"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('usul3-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate'
      ? caches.match('index.html')
      : new Response('', { status: 504, statusText: 'Hors ligne' })))
  );
});
