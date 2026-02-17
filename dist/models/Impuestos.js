"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Impuestos = void 0;
const Traslado_1 = require("./Traslado");
const Retencion_1 = require("./Retencion");
class Impuestos {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.traslados)
                this.traslados = data.traslados.map(d => new Traslado_1.Traslado(d));
            if (data.retenciones)
                this.retenciones = data.retenciones.map(d => new Retencion_1.Retencion(d));
        }
    }
}
exports.Impuestos = Impuestos;
//# sourceMappingURL=Impuestos.js.map