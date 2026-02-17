"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Concepto = void 0;
const ImpuestosConcepto_1 = require("./ImpuestosConcepto");
const ACuentaTerceros_1 = require("./ACuentaTerceros");
const InformacionAduanera_1 = require("./InformacionAduanera");
const CuentaPredial_1 = require("./CuentaPredial");
const Parte_1 = require("./Parte");
class Concepto {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.impuestos)
                this.impuestos = new ImpuestosConcepto_1.ImpuestosConcepto(data.impuestos);
            if (data.aCuentaTerceros)
                this.aCuentaTerceros = new ACuentaTerceros_1.ACuentaTerceros(data.aCuentaTerceros);
            if (data.informacionAduanera)
                this.informacionAduanera = new InformacionAduanera_1.InformacionAduanera(data.informacionAduanera);
            if (data.cuentaPredial)
                this.cuentaPredial = new CuentaPredial_1.CuentaPredial(data.cuentaPredial);
            if (data.parte)
                this.parte = new Parte_1.Parte(data.parte);
        }
    }
}
exports.Concepto = Concepto;
//# sourceMappingURL=Concepto.js.map