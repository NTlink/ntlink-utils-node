"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Entidad = void 0;
const Contabilidad_1 = require("./Contabilidad");
class Entidad {
    constructor(data) {
        this.contabilidad = [];
        if (data) {
            Object.assign(this, data);
            if (data.contabilidad)
                this.contabilidad = data.contabilidad.map(c => new Contabilidad_1.Contabilidad(c));
        }
    }
}
exports.Entidad = Entidad;
//# sourceMappingURL=Entidad.js.map