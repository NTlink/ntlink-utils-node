"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Receptor = void 0;
const SubContratacion_1 = require("./SubContratacion");
class Receptor {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.subContratacion)
                this.subContratacion = data.subContratacion.map(s => new SubContratacion_1.SubContratacion(s));
        }
    }
}
exports.Receptor = Receptor;
//# sourceMappingURL=Receptor.js.map