"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatosAdquiriente = exports.DatosAdquirientesCopSC = exports.DatosAdquirienteCopSC = exports.DatosUnAdquiriente = void 0;
class DatosUnAdquiriente {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.DatosUnAdquiriente = DatosUnAdquiriente;
class DatosAdquirienteCopSC {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.DatosAdquirienteCopSC = DatosAdquirienteCopSC;
class DatosAdquirientesCopSC {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.datosAdquirienteCopSC)
                this.datosAdquirienteCopSC = data.datosAdquirienteCopSC.map(d => new DatosAdquirienteCopSC(d));
        }
    }
}
exports.DatosAdquirientesCopSC = DatosAdquirientesCopSC;
class DatosAdquiriente {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.datosUnAdquiriente)
                this.datosUnAdquiriente = new DatosUnAdquiriente(data.datosUnAdquiriente);
            if (data.datosAdquirientesCopSC)
                this.datosAdquirientesCopSC = new DatosAdquirientesCopSC(data.datosAdquirientesCopSC);
        }
    }
}
exports.DatosAdquiriente = DatosAdquiriente;
//# sourceMappingURL=DatosAdquiriente.js.map