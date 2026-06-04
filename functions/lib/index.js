"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.incrementPromptCounter = exports.ssr = void 0;
const app_1 = require("firebase-admin/app");
const v2_1 = require("firebase-functions/v2");
(0, app_1.initializeApp)();
(0, v2_1.setGlobalOptions)({ region: 'europe-west1' });
var ssr_1 = require("./ssr");
Object.defineProperty(exports, "ssr", { enumerable: true, get: function () { return ssr_1.ssr; } });
var counters_1 = require("./counters");
Object.defineProperty(exports, "incrementPromptCounter", { enumerable: true, get: function () { return counters_1.incrementPromptCounter; } });
//# sourceMappingURL=index.js.map