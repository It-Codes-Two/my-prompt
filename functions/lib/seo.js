"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SITE_ORIGIN = void 0;
exports.canonicalUrl = canonicalUrl;
exports.promptUrl = promptUrl;
exports.tagUrl = tagUrl;
// Copia sincronizzata di `shared/seo.ts`.
// `functions/` ha `rootDir: src` e non può importare fuori da qui, quindi
// la costante è duplicata. Se cambi il dominio, aggiorna ENTRAMBI i file.
exports.SITE_ORIGIN = 'https://app.myprompt.dev';
function canonicalUrl(path) {
    const clean = path.startsWith('/') ? path : `/${path}`;
    return `${exports.SITE_ORIGIN}${clean === '/' ? '' : clean}`;
}
function promptUrl(slug) {
    return canonicalUrl(`/p/${encodeURIComponent(slug)}`);
}
function tagUrl(tag) {
    return canonicalUrl(`/community/tag/${encodeURIComponent(tag)}`);
}
//# sourceMappingURL=seo.js.map