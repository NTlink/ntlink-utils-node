"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmisorNomina = void 0;
const EntidadSNCF_1 = require("./EntidadSNCF");
class EmisorNomina {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.entidadSNCF)
                this.entidadSNCF = new EntidadSNCF_1.EntidadSNCF(data.entidadSNCF);
        }
    }
}
exports.EmisorNomina = EmisorNomina;
//# sourceMappingURL=EmisorNomina.js.map