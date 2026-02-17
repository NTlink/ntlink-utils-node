"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Deducciones = void 0;
const Deduccion_1 = require("./Deduccion");
class Deducciones {
    constructor(data) {
        this.deduccion = [];
        if (data) {
            Object.assign(this, data);
            if (data.deduccion)
                this.deduccion = data.deduccion.map(d => new Deduccion_1.Deduccion(d));
        }
    }
}
exports.Deducciones = Deducciones;
//# sourceMappingURL=Deducciones.js.map