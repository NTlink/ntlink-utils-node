"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrasladosP = void 0;
const TrasladoP_1 = require("./TrasladoP");
class TrasladosP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.trasladoP)
                this.trasladoP = data.trasladoP.map(item => new TrasladoP_1.TrasladoP(item));
        }
    }
}
exports.TrasladosP = TrasladosP;
//# sourceMappingURL=TrasladosP.js.map