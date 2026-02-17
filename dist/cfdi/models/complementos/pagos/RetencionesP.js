"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetencionesP = void 0;
const RetencionP_1 = require("./RetencionP");
class RetencionesP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.retencionP)
                this.retencionP = data.retencionP.map(item => new RetencionP_1.RetencionP(item));
        }
    }
}
exports.RetencionesP = RetencionesP;
//# sourceMappingURL=RetencionesP.js.map