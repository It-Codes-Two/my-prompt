"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ssr = exports.stripeWebhook = exports.createPortalSession = exports.createCheckoutSession = void 0;
const app_1 = require("firebase-admin/app");
const v2_1 = require("firebase-functions/v2");
(0, app_1.initializeApp)();
(0, v2_1.setGlobalOptions)({ region: 'europe-west1' });
var checkout_1 = require("./checkout");
Object.defineProperty(exports, "createCheckoutSession", { enumerable: true, get: function () { return checkout_1.createCheckoutSession; } });
Object.defineProperty(exports, "createPortalSession", { enumerable: true, get: function () { return checkout_1.createPortalSession; } });
var webhook_1 = require("./webhook");
Object.defineProperty(exports, "stripeWebhook", { enumerable: true, get: function () { return webhook_1.stripeWebhook; } });
var ssr_1 = require("./ssr");
Object.defineProperty(exports, "ssr", { enumerable: true, get: function () { return ssr_1.ssr; } });
//# sourceMappingURL=index.js.map