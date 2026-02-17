"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartaPorte = void 0;
const RegimenesAduanerosCP_1 = require("./RegimenesAduanerosCP");
const UbicacionesCP_1 = require("./UbicacionesCP");
const MercanciasCP_1 = require("./MercanciasCP");
const FiguraTransporteCP_1 = require("./FiguraTransporteCP");
class CartaPorte {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.regimenesAduaneros)
                this.regimenesAduaneros = new RegimenesAduanerosCP_1.RegimenesAduanerosCP(data.regimenesAduaneros);
            if (data.ubicaciones)
                this.ubicaciones = new UbicacionesCP_1.UbicacionesCP(data.ubicaciones);
            if (data.mercancias)
                this.mercancias = new MercanciasCP_1.MercanciasCP(data.mercancias);
            if (data.figuraTransporte)
                this.figuraTransporte = new FiguraTransporteCP_1.FiguraTransporteCP(data.figuraTransporte);
        }
    }
}
exports.CartaPorte = CartaPorte;
//# sourceMappingURL=CartaPorte.js.map