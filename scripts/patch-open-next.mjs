// Workarounds para @opennextjs/cloudflare 1.20.x + Next 16.5 (Turbopack).
// Se aplican sobre .open-next/server-functions/default/handler.mjs ANTES de que
// wrangler empaquete el worker. Eliminar cuando OpenNext lo soporte de forma nativa.
//
// 1) Next hace require() dinámico de functions-config-manifest.json en
//    getMiddlewareConfig(); no funciona en Workers. Este proyecto no usa
//    middleware, así que se devuelve undefined.
// 2) OpenNext genera una función `requireChunk(chunkPath)` (switch estático) con
//    el mismo nombre que la función asíncrona `requireChunk(chunkPath, sourceModuleId)`
//    del runtime de Turbopack y la pisa. loadChunkAsync() recibe entonces un módulo
//    en vez de una promesa ("a3.then is not a function"). Se restaura como
//    `requireChunkAsync`.
import fs from "node:fs";

const file = ".open-next/server-functions/default/handler.mjs";
let src = fs.readFileSync(file, "utf8");

if (src.includes("/* patched-opennext */")) {
  console.log("patch-open-next: ya aplicado");
  process.exit(0);
}

let n1 = 0;
src = src.replace(
  /return require\(\(0,[\w$]+\.join\)\(this\.distDir,"server",[\w$]+\.FUNCTIONS_CONFIG_MANIFEST\)\)\.functions\["\/_middleware"\]/g,
  () => (n1++, "return void 0"),
);

let n2 = 0;
src = src.replace(
  /function loadChunkAsync\(chunkData\)\{/g,
  () => (
    n2++,
    `function requireChunkAsync(chunkPath,sourceModuleId){try{let chunkModules=requireChunk(chunkPath);installCompressedModuleFactories(chunkModules,0);return loadedChunk}catch(cause){let error=new Error("Failed to load chunk "+chunkPath+" from module "+sourceModuleId,{cause});error.name="ChunkLoadError";return Promise.reject(error)}}function loadChunkAsync(chunkData){`
  ),
);
const before = src.length;
src = src
  .replaceAll("entry=requireChunk(chunkPath,sourceModuleId)", "entry=requireChunkAsync(chunkPath,sourceModuleId)")
  .replaceAll("()=>requireChunk(chunkPath,sourceModuleId)", "()=>requireChunkAsync(chunkPath,sourceModuleId)");

if (!n1 || !n2) {
  console.warn(`patch-open-next: patrones no encontrados (middleware=${n1}, chunks=${n2}). ¿Ya corregido upstream?`);
}
fs.writeFileSync(file, src + "\n/* patched-opennext */\n");
console.log(`patch-open-next: middleware=${n1}, chunks=${n2} parcheados`);
