"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Aerolineas = void 0;
const OtrosCargos_1 = require("./OtrosCargos");
class Aerolineas {
    constructor(data) {
        this.version = "1.0";
        if (data) {
            Object.assign(this, data);
            if (data.otrosCargos)
                this.otrosCargos = new OtrosCargos_1.OtrosCargos(data.otrosCargos);
        }
    }
}
exports.Aerolineas = Aerolineas;
//# sourceMappingURL=Aerolineas.js.map