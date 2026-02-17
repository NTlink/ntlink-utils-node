"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReceptorCCE = void 0;
const DomicilioCCE_1 = require("./DomicilioCCE");
class ReceptorCCE {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.domicilio)
                this.domicilio = new DomicilioCCE_1.DomicilioCCE(data.domicilio);
        }
    }
}
exports.ReceptorCCE = ReceptorCCE;
//# sourceMappingURL=ReceptorCCE.js.map