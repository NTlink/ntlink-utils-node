"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cfdi = void 0;
const Emisor_1 = require("./Emisor");
const Receptor_1 = require("./Receptor");
const Concepto_1 = require("./Concepto");
const Impuestos_1 = require("./Impuestos");
const Complemento_1 = require("./Complemento");
const InformacionGlobal_1 = require("./InformacionGlobal");
const CfdiRelacionados_1 = require("./CfdiRelacionados");
class Cfdi {
    constructor(data) {
        this.version = "4.0";
        this.subtotal = 0;
        this.total = 0;
        if (data) {
            Object.assign(this, data);
            if (data.informacionGlobal)
                this.informacionGlobal = new InformacionGlobal_1.InformacionGlobal(data.informacionGlobal);
            if (data.cfdiRelacionados)
                this.cfdiRelacionados = new CfdiRelacionados_1.CfdiRelacionados(data.cfdiRelacionados);
            if (data.emisor)
                this.emisor = new Emisor_1.Emisor(data.emisor);
            if (data.receptor)
                this.receptor = new Receptor_1.Receptor(data.receptor);
            if (data.conceptos)
                this.conceptos = data.conceptos.map(c => new Concepto_1.Concepto(c));
            if (data.impuestos)
                this.impuestos = new Impuestos_1.Impuestos(data.impuestos);
            if (data.complemento)
                this.complemento = new Complemento_1.Complemento(data.complemento);
        }
    }
}
exports.Cfdi = Cfdi;
//# sourceMappingURL=Cfdi.js.map