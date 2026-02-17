"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UbicacionCP = void 0;
const DomicilioCP_1 = require("./DomicilioCP");
class UbicacionCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.domicilio)
                this.domicilio = new DomicilioCP_1.DomicilioCP(data.domicilio);
        }
    }
}
exports.UbicacionCP = UbicacionCP;
//# sourceMappingURL=UbicacionCP.js.map