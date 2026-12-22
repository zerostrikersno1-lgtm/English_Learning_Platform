const CACHE='aquinas-hub-v1';
const FILES=['./','./index.html','./css/style.css','./js/storage.js','./js/quiz-engine.js','./js/app.js','./manifest.webmanifest',
'./data/grammar.json','./data/sentence-transformation.json','./data/comprehension.json','./data/literature.json','./data/vocabulary.json','./data/classical-allusions.json','./data/writing.json','./data/past-papers.json','./data/quizzes.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res}).catch(()=>caches.match('./index.html'))))});
