"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParcialesConstruccion = void 0;
const Inmueble_1 = require("./Inmueble");
class ParcialesConstruccion {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.inmueble)
                this.inmueble = new Inmueble_1.Inmueble(data.inmueble);
        }
    }
}
exports.ParcialesConstruccion = ParcialesConstruccion;
//# sourceMappingURL=ParcialesConstruccion.js.map