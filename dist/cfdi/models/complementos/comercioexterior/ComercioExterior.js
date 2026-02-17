"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComercioExterior = void 0;
const EmisorCCE_1 = require("./EmisorCCE");
const PropietarioCCE_1 = require("./PropietarioCCE");
const ReceptorCCE_1 = require("./ReceptorCCE");
const DestinatarioCCE_1 = require("./DestinatarioCCE");
const MercanciasCCE_1 = require("./MercanciasCCE");
class ComercioExterior {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.emisor)
                this.emisor = new EmisorCCE_1.EmisorCCE(data.emisor);
            if (data.propietario)
                this.propietario = data.propietario.map(p => new PropietarioCCE_1.PropietarioCCE(p));
            if (data.receptor)
                this.receptor = new ReceptorCCE_1.ReceptorCCE(data.receptor);
            if (data.destinatario)
                this.destinatario = data.destinatario.map(d => new DestinatarioCCE_1.DestinatarioCCE(d));
            if (data.mercancias)
                this.mercancias = new MercanciasCCE_1.MercanciasCCE(data.mercancias);
        }
    }
}
exports.ComercioExterior = ComercioExterior;
//# sourceMappingURL=ComercioExterior.js.map