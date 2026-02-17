"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DestinatarioCCE = void 0;
const DomicilioCCE_1 = require("./DomicilioCCE");
class DestinatarioCCE {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.domicilio)
                this.domicilio = data.domicilio.map(d => new DomicilioCCE_1.DomicilioCCE(d));
        }
    }
}
exports.DestinatarioCCE = DestinatarioCCE;
//# sourceMappingURL=DestinatarioCCE.js.map