"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImpuestosDR = void 0;
const RetencionesDR_1 = require("./RetencionesDR");
const TrasladosDR_1 = require("./TrasladosDR");
class ImpuestosDR {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.retencionesDR)
                this.retencionesDR = new RetencionesDR_1.RetencionesDR(data.retencionesDR);
            if (data.trasladosDR)
                this.trasladosDR = new TrasladosDR_1.TrasladosDR(data.trasladosDR);
        }
    }
}
exports.ImpuestosDR = ImpuestosDR;
//# sourceMappingURL=ImpuestosDR.js.map