"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentoRelacionado = void 0;
const ImpuestosDR_1 = require("./ImpuestosDR");
class DocumentoRelacionado {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.impuestosDR)
                this.impuestosDR = new ImpuestosDR_1.ImpuestosDR(data.impuestosDR);
        }
    }
}
exports.DocumentoRelacionado = DocumentoRelacionado;
//# sourceMappingURL=DocumentoRelacionado.js.map