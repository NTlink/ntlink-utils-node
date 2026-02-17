"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TiposFiguraCP = void 0;
const PartesTransporteCP_1 = require("./PartesTransporteCP");
const DomicilioCP_1 = require("./DomicilioCP");
class TiposFiguraCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.partesTransporte)
                this.partesTransporte = data.partesTransporte.map(p => new PartesTransporteCP_1.PartesTransporteCP(p));
            if (data.domicilio)
                this.domicilio = new DomicilioCP_1.DomicilioCP(data.domicilio);
        }
    }
}
exports.TiposFiguraCP = TiposFiguraCP;
//# sourceMappingURL=TiposFiguraCP.js.map