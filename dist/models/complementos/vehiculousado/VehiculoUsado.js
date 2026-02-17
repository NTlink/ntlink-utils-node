"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehiculoUsado = void 0;
const TInformacionAduanera_1 = require("./TInformacionAduanera");
class VehiculoUsado {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.informacionAduanera)
                this.informacionAduanera = data.informacionAduanera.map(i => new TInformacionAduanera_1.TInformacionAduanera(i));
        }
    }
}
exports.VehiculoUsado = VehiculoUsado;
//# sourceMappingURL=VehiculoUsado.js.map