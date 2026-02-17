"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeyendasFiscales = void 0;
const Leyenda_1 = require("./Leyenda");
class LeyendasFiscales {
    constructor(data) {
        this.version = "1.0";
        this.leyenda = [];
        if (data) {
            Object.assign(this, data);
            if (data.leyenda)
                this.leyenda = data.leyenda.map(l => new Leyenda_1.Leyenda(l));
        }
    }
}
exports.LeyendasFiscales = LeyendasFiscales;
//# sourceMappingURL=LeyendasFiscales.js.map