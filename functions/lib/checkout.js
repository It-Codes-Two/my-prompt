"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPortalSession = exports.createCheckoutSession = void 0;
const https_1 = require("firebase-functions/v2/https");
const firestore_1 = require("firebase-admin/firestore");
const stripe_1 = __importDefault(require("stripe"));
function getStripe() {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key)
        throw new https_1.HttpsError('internal', 'Stripe not configured');
    return new stripe_1.default(key);
}
exports.createCheckoutSession = (0, https_1.onCall)({ cors: true }, async (request) => {
    if (!request.auth)
        throw new https_1.HttpsError('unauthenticated', 'Login required');
    const uid = request.auth.uid;
    const email = request.auth.token.email;
    const priceId = process.env.STRIPE_PRICE_ID;
    if (!priceId)
        throw new https_1.HttpsError('internal', 'Price ID not configured');
    const stripe = getStripe();
    const db = (0, firestore_1.getFirestore)();
    const userRef = db.collection('users').doc(uid);
    const userSnap = await userRef.get();
    const userData = userSnap.data();
    let customerId = userData?.stripeCustomerId;
    if (!customerId) {
        const customer = await stripe.customers.create({ email: email ?? undefined, metadata: { uid } });
        customerId = customer.id;
        await userRef.update({ stripeCustomerId: customerId });
    }
    const appUrl = process.env.APP_URL ?? 'https://app.myprompt.app';
    const session = await stripe.checkout.sessions.create({
        customer: customerId,
        mode: 'subscription',
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${appUrl}/settings?section=subscription&checkout=success`,
        cancel_url: `${appUrl}/settings?section=subscription`,
        metadata: { uid },
    });
    return { sessionUrl: session.url };
});
exports.createPortalSession = (0, https_1.onCall)({ cors: true }, async (request) => {
    if (!request.auth)
        throw new https_1.HttpsError('unauthenticated', 'Login required');
    const uid = request.auth.uid;
    const db = (0, firestore_1.getFirestore)();
    const userSnap = await db.collection('users').doc(uid).get();
    const customerId = userSnap.data()?.stripeCustomerId;
    if (!customerId)
        throw new https_1.HttpsError('not-found', 'No Stripe customer found');
    const stripe = getStripe();
    const appUrl = process.env.APP_URL ?? 'https://app.myprompt.app';
    const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: `${appUrl}/settings?section=subscription`,
    });
    return { portalUrl: session.url };
});
//# sourceMappingURL=checkout.js.map