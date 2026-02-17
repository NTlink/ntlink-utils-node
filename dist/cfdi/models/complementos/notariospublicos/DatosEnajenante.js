"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatosEnajenante = exports.DatosEnajenantesCopSC = exports.DatosEnajenanteCopSC = exports.DatosUnEnajenante = void 0;
class DatosUnEnajenante {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.DatosUnEnajenante = DatosUnEnajenante;
class DatosEnajenanteCopSC {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.DatosEnajenanteCopSC = DatosEnajenanteCopSC;
class DatosEnajenantesCopSC {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.datosEnajenanteCopSC)
                this.datosEnajenanteCopSC = data.datosEnajenanteCopSC.map(d => new DatosEnajenanteCopSC(d));
        }
    }
}
exports.DatosEnajenantesCopSC = DatosEnajenantesCopSC;
class DatosEnajenante {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.datosUnEnajenante)
                this.datosUnEnajenante = new DatosUnEnajenante(data.datosUnEnajenante);
            if (data.datosEnajenantesCopSC)
                this.datosEnajenantesCopSC = new DatosEnajenantesCopSC(data.datosEnajenantesCopSC);
        }
    }
}
exports.DatosEnajenante = DatosEnajenante;
//# sourceMappingURL=DatosEnajenante.js.map