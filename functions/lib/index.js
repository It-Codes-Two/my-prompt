"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ssr = void 0;
const app_1 = require("firebase-admin/app");
const v2_1 = require("firebase-functions/v2");
(0, app_1.initializeApp)();
(0, v2_1.setGlobalOptions)({ region: 'europe-west1' });
var ssr_1 = require("./ssr");
Object.defineProperty(exports, "ssr", { enumerable: true, get: function () { return ssr_1.ssr; } });
//# sourceMappingURL=index.js.map