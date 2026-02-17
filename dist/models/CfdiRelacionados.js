"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CfdiRelacionados = void 0;
const CfdiRelacionado_1 = require("./CfdiRelacionado");
class CfdiRelacionados {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.cfdiRelacionado)
                this.cfdiRelacionado = data.cfdiRelacionado.map(d => new CfdiRelacionado_1.CfdiRelacionado(d));
        }
    }
}
exports.CfdiRelacionados = CfdiRelacionados;
//# sourceMappingURL=CfdiRelacionados.js.map