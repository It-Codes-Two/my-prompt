"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripeWebhook = void 0;
const https_1 = require("firebase-functions/v2/https");
const firestore_1 = require("firebase-admin/firestore");
const stripe_1 = __importDefault(require("stripe"));
exports.stripeWebhook = (0, https_1.onRequest)({ cors: false }, async (req, res) => {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!webhookSecret || !stripeKey) {
        res.status(500).send('Stripe not configured');
        return;
    }
    const stripe = new stripe_1.default(stripeKey);
    const sig = req.headers['stripe-signature'];
    let event;
    try {
        event = stripe.webhooks.constructEvent(req.rawBody, sig, webhookSecret);
    }
    catch {
        res.status(400).send('Webhook signature verification failed');
        return;
    }
    const db = (0, firestore_1.getFirestore)();
    async function updatePlanByCustomerId(customerId, plan) {
        const snap = await db.collection('users')
            .where('stripeCustomerId', '==', customerId)
            .limit(1)
            .get();
        if (snap.empty)
            return;
        await snap.docs[0].ref.update({ plan });
    }
    switch (event.type) {
        case 'checkout.session.completed': {
            const session = event.data.object;
            if (session.mode === 'subscription' && session.payment_status === 'paid') {
                const uid = session.metadata?.uid;
                if (uid) {
                    await db.collection('users').doc(uid).update({ plan: 'pro' });
                }
                else if (session.customer) {
                    await updatePlanByCustomerId(session.customer, 'pro');
                }
            }
            break;
        }
        case 'customer.subscription.updated': {
            const sub = event.data.object;
            const plan = sub.status === 'active' ? 'pro' : 'free';
            await updatePlanByCustomerId(sub.customer, plan);
            break;
        }
        case 'customer.subscription.deleted': {
            const sub = event.data.object;
            await updatePlanByCustomerId(sub.customer, 'free');
            break;
        }
    }
    res.status(200).send('ok');
});
//# sourceMappingURL=webhook.js.map