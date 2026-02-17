"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtrosCargos = void 0;
const Cargo_1 = require("./Cargo");
class OtrosCargos {
    constructor(data) {
        this.cargo = [];
        if (data) {
            Object.assign(this, data);
            if (data.cargo)
                this.cargo = data.cargo.map(c => new Cargo_1.Cargo(c));
        }
    }
}
exports.OtrosCargos = OtrosCargos;
//# sourceMappingURL=OtrosCargos.js.map