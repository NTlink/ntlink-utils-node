"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pago = void 0;
const DocumentoRelacionado_1 = require("./DocumentoRelacionado");
const ImpuestosP_1 = require("./ImpuestosP");
class Pago {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.relacionados)
                this.relacionados = data.relacionados.map(r => new DocumentoRelacionado_1.DocumentoRelacionado(r));
            if (data.impuestosP)
                this.impuestosP = new ImpuestosP_1.ImpuestosP(data.impuestosP);
        }
    }
}
exports.Pago = Pago;
//# sourceMappingURL=Pago.js.map