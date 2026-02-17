"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImpuestosP = void 0;
const RetencionesP_1 = require("./RetencionesP");
const TrasladosP_1 = require("./TrasladosP");
class ImpuestosP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.retencionesP)
                this.retencionesP = new RetencionesP_1.RetencionesP(data.retencionesP);
            if (data.trasladosP)
                this.trasladosP = new TrasladosP_1.TrasladosP(data.trasladosP);
        }
    }
}
exports.ImpuestosP = ImpuestosP;
//# sourceMappingURL=ImpuestosP.js.map