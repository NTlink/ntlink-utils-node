"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtroPago = void 0;
const SubsidioAlEmpleo_1 = require("./SubsidioAlEmpleo");
const CompensacionSaldosAFavor_1 = require("./CompensacionSaldosAFavor");
class OtroPago {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.subsidioAlEmpleo)
                this.subsidioAlEmpleo = new SubsidioAlEmpleo_1.SubsidioAlEmpleo(data.subsidioAlEmpleo);
            if (data.compensacionSaldosAFavor)
                this.compensacionSaldosAFavor = new CompensacionSaldosAFavor_1.CompensacionSaldosAFavor(data.compensacionSaldosAFavor);
        }
    }
}
exports.OtroPago = OtroPago;
//# sourceMappingURL=OtroPago.js.map