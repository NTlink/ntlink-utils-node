"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImpuestosConcepto = void 0;
const TrasladoConcepto_1 = require("./TrasladoConcepto");
const RetencionConcepto_1 = require("./RetencionConcepto");
class ImpuestosConcepto {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.traslados)
                this.traslados = data.traslados.map(d => new TrasladoConcepto_1.TrasladoConcepto(d));
            if (data.retenciones)
                this.retenciones = data.retenciones.map(d => new RetencionConcepto_1.RetencionConcepto(d));
        }
    }
}
exports.ImpuestosConcepto = ImpuestosConcepto;
//# sourceMappingURL=ImpuestosConcepto.js.map