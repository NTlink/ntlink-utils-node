"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UbicacionesCP = void 0;
const UbicacionCP_1 = require("./UbicacionCP");
class UbicacionesCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.ubicacion)
                this.ubicacion = data.ubicacion.map(u => new UbicacionCP_1.UbicacionCP(u));
        }
    }
}
exports.UbicacionesCP = UbicacionesCP;
//# sourceMappingURL=UbicacionesCP.js.map