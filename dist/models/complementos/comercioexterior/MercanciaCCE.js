"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MercanciaCCE = void 0;
const DescripcionesEspecificasCCE_1 = require("./DescripcionesEspecificasCCE");
class MercanciaCCE {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.descripcionesEspecificas)
                this.descripcionesEspecificas = data.descripcionesEspecificas.map(d => new DescripcionesEspecificasCCE_1.DescripcionesEspecificasCCE(d));
        }
    }
}
exports.MercanciaCCE = MercanciaCCE;
//# sourceMappingURL=MercanciaCCE.js.map