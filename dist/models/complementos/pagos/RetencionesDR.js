"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetencionesDR = void 0;
const RetencionDR_1 = require("./RetencionDR");
class RetencionesDR {
    constructor(data) {
        if (data)
            Object.assign(this, data);
        if (data === null || data === void 0 ? void 0 : data.retencionDR)
            this.retencionDR = data.retencionDR.map(item => new RetencionDR_1.RetencionDR(item));
    }
}
exports.RetencionesDR = RetencionesDR;
//# sourceMappingURL=RetencionesDR.js.map