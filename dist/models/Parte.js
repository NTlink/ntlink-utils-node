"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Parte = void 0;
class Parte {
    constructor(data) {
        this.cantidad = 1;
        this.valorUnitario = 1;
        this.importe = 1;
        if (data)
            Object.assign(this, data);
    }
}
exports.Parte = Parte;
//# sourceMappingURL=Parte.js.map