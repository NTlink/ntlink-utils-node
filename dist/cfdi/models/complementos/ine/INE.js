"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INE = void 0;
const Entidad_1 = require("./Entidad");
class INE {
    constructor(data) {
        this.version = "1.1";
        this.entidad = [];
        if (data) {
            Object.assign(this, data);
            if (data.entidad)
                this.entidad = data.entidad.map(e => new Entidad_1.Entidad(e));
        }
    }
}
exports.INE = INE;
//# sourceMappingURL=INE.js.map