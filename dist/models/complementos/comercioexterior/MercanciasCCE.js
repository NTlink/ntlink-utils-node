"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MercanciasCCE = void 0;
const MercanciaCCE_1 = require("./MercanciaCCE");
class MercanciasCCE {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.mercancia)
                this.mercancia = data.mercancia.map(m => new MercanciaCCE_1.MercanciaCCE(m));
        }
    }
}
exports.MercanciasCCE = MercanciasCCE;
//# sourceMappingURL=MercanciasCCE.js.map