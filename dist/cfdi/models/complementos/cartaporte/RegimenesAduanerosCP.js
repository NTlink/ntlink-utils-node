"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegimenesAduanerosCP = exports.RegimenAduaneroCCP = void 0;
class RegimenAduaneroCCP {
    constructor(data) {
        if (data)
            Object.assign(this, data);
    }
}
exports.RegimenAduaneroCCP = RegimenAduaneroCCP;
class RegimenesAduanerosCP {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.regimenAduaneroCCP)
                this.regimenAduaneroCCP = data.regimenAduaneroCCP.map(r => new RegimenAduaneroCCP(r));
        }
    }
}
exports.RegimenesAduanerosCP = RegimenesAduanerosCP;
//# sourceMappingURL=RegimenesAduanerosCP.js.map