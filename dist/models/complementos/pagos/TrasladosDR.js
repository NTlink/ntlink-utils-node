"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrasladosDR = void 0;
const TrasladoDR_1 = require("./TrasladoDR");
class TrasladosDR {
    constructor(data) {
        if (data)
            Object.assign(this, data);
        if (data === null || data === void 0 ? void 0 : data.trasladoDR)
            this.trasladoDR = data.trasladoDR.map(item => new TrasladoDR_1.TrasladoDR(item));
    }
}
exports.TrasladosDR = TrasladosDR;
//# sourceMappingURL=TrasladosDR.js.map