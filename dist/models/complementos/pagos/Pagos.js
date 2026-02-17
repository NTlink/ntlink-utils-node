"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pagos = void 0;
const Totales_1 = require("./Totales");
const Pago_1 = require("./Pago");
class Pagos {
    constructor(data) {
        this.version = "2.0";
        if (data) {
            Object.assign(this, data);
            if (data.totales)
                this.totales = new Totales_1.Totales(data.totales);
            if (data.pagos)
                this.pagos = data.pagos.map(p => new Pago_1.Pago(p));
        }
    }
}
exports.Pagos = Pagos;
//# sourceMappingURL=Pagos.js.map