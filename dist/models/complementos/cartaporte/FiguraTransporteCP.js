"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiguraTransporteCP = void 0;
const TiposFiguraCP_1 = require("./TiposFiguraCP");
class FiguraTransporteCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.tiposFigura)
                this.tiposFigura = data.tiposFigura.map(t => new TiposFiguraCP_1.TiposFiguraCP(t));
        }
    }
}
exports.FiguraTransporteCP = FiguraTransporteCP;
//# sourceMappingURL=FiguraTransporteCP.js.map