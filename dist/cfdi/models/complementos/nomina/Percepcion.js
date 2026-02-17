"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Percepcion = void 0;
const AccionesOTitulos_1 = require("./AccionesOTitulos");
const HorasExtra_1 = require("./HorasExtra");
class Percepcion {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.accionesOTitulos)
                this.accionesOTitulos = new AccionesOTitulos_1.AccionesOTitulos(data.accionesOTitulos);
            if (data.horasExtra)
                this.horasExtra = data.horasExtra.map(h => new HorasExtra_1.HorasExtra(h));
        }
    }
}
exports.Percepcion = Percepcion;
//# sourceMappingURL=Percepcion.js.map