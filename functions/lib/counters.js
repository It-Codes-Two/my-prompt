"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.incrementPromptCounter = void 0;
const https_1 = require("firebase-functions/v2/https");
const firestore_1 = require("firebase-admin/firestore");
const COUNTER_FIELD = { fork: 'forkCount', copy: 'copyCount' };
function isValidSlug(slug) {
    return typeof slug === 'string' && /^[a-z0-9-]{1,200}$/i.test(slug);
}
// Incremento atomico dei contatori fork/copy lato server: i client non possono
// più scrivere forkCount/copyCount direttamente (vedi firestore.rules), così un
// utente non può impostare valori arbitrari. Ogni chiamata vale esattamente +1.
exports.incrementPromptCounter = (0, https_1.onCall)(async (request) => {
    if (!request.auth) {
        throw new https_1.HttpsError('unauthenticated', 'Sign in required');
    }
    const { slug, counter } = (request.data ?? {});
    if (!isValidSlug(slug)) {
        throw new https_1.HttpsError('invalid-argument', 'Invalid slug');
    }
    if (counter !== 'fork' && counter !== 'copy') {
        throw new https_1.HttpsError('invalid-argument', 'Invalid counter');
    }
    const ref = (0, firestore_1.getFirestore)().collection('publicPrompts').doc(slug);
    const snap = await ref.get();
    if (!snap.exists || snap.get('status') !== 'published') {
        throw new https_1.HttpsError('not-found', 'Prompt not available');
    }
    await ref.update({
        [COUNTER_FIELD[counter]]: firestore_1.FieldValue.increment(1),
    });
    return { ok: true };
});
//# sourceMappingURL=counters.js.map