"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Percepciones = void 0;
const Percepcion_1 = require("./Percepcion");
const JubilacionPensionRetiro_1 = require("./JubilacionPensionRetiro");
const SeparacionIndemnizacion_1 = require("./SeparacionIndemnizacion");
class Percepciones {
    constructor(data) {
        this.percepcion = [];
        if (data) {
            Object.assign(this, data);
            if (data.percepcion)
                this.percepcion = data.percepcion.map(p => new Percepcion_1.Percepcion(p));
            if (data.jubilacionPensionRetiro)
                this.jubilacionPensionRetiro = new JubilacionPensionRetiro_1.JubilacionPensionRetiro(data.jubilacionPensionRetiro);
            if (data.separacionIndemnizacion)
                this.separacionIndemnizacion = new SeparacionIndemnizacion_1.SeparacionIndemnizacion(data.separacionIndemnizacion);
        }
    }
}
exports.Percepciones = Percepciones;
//# sourceMappingURL=Percepciones.js.map