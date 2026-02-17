"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Emisor = void 0;
const EntidadSNCF_1 = require("./EntidadSNCF");
class Emisor {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.entidadSNCF)
                this.entidadSNCF = new EntidadSNCF_1.EntidadSNCF(data.entidadSNCF);
        }
    }
}
exports.Emisor = Emisor;
//# sourceMappingURL=Emisor.js.map