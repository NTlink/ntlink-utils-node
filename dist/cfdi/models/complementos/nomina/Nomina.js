"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Nomina = void 0;
const EmisorNomina_1 = require("./EmisorNomina");
const ReceptorNomina_1 = require("./ReceptorNomina");
const Percepciones_1 = require("./Percepciones");
const Deducciones_1 = require("./Deducciones");
const OtroPago_1 = require("./OtroPago");
const Incapacidad_1 = require("./Incapacidad");
class Nomina {
    constructor(data) {
        this.otrosPagos = [];
        this.incapacidades = [];
        if (data) {
            Object.assign(this, data);
            if (data.emisor)
                this.emisor = new EmisorNomina_1.EmisorNomina(data.emisor);
            if (data.receptor)
                this.receptor = new ReceptorNomina_1.ReceptorNomina(data.receptor);
            if (data.percepciones)
                this.percepciones = new Percepciones_1.Percepciones(data.percepciones);
            if (data.deducciones)
                this.deducciones = new Deducciones_1.Deducciones(data.deducciones);
            if (data.otrosPagos)
                this.otrosPagos = data.otrosPagos.map(o => new OtroPago_1.OtroPago(o));
            if (data.incapacidades)
                this.incapacidades = data.incapacidades.map(i => new Incapacidad_1.Incapacidad(i));
        }
    }
}
exports.Nomina = Nomina;
//# sourceMappingURL=Nomina.js.map