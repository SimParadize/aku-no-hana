// Service worker do Aku no Hana.
// Guarda só os arquivos do próprio app (página, manifesto, ícones) para abrir sem internet.
// Tudo o mais (imagens publicadas, GitHub, Supabase, CDNs) passa direto pela rede e nunca é guardado.

const CACHE = "aku-no-hana-shell-v2";
const SHELL_NAMES = ["", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-192-maskable.png", "icon-512-maskable.png", "icon.svg"];

const SCOPE_URL = new URL("./", self.registration.scope).href;
const INDEX_URL = new URL("index.html", self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(
        SHELL_NAMES.map((name) => {
          const url = new URL(name, self.registration.scope).href;
          return cache.add(url).catch(() => null);
        })
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isShellRequest(url) {
  if (url.origin !== self.location.origin) return false;
  if (!url.href.startsWith(SCOPE_URL)) return false;
  const name = url.href.slice(SCOPE_URL.length).split("?")[0];
  return SHELL_NAMES.includes(name);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (!isShellRequest(url)) return; // o resto segue direto para a rede

  // Rede primeiro (para pegar atualizações); se estiver sem internet, usa a cópia guardada.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req.url, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req.url)
          .then((hit) => hit || caches.match(INDEX_URL) || caches.match(SCOPE_URL))
      )
  );
});
