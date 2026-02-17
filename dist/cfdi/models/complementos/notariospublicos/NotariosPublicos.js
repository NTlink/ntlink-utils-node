"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotariosPublicos = void 0;
const DescInmuebles_1 = require("./DescInmuebles");
const DatosOperacion_1 = require("./DatosOperacion");
const DatosNotario_1 = require("./DatosNotario");
const DatosEnajenante_1 = require("./DatosEnajenante");
const DatosAdquiriente_1 = require("./DatosAdquiriente");
class NotariosPublicos {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.descInmuebles)
                this.descInmuebles = new DescInmuebles_1.DescInmuebles(data.descInmuebles);
            if (data.datosOperacion)
                this.datosOperacion = new DatosOperacion_1.DatosOperacion(data.datosOperacion);
            if (data.datosNotario)
                this.datosNotario = new DatosNotario_1.DatosNotario(data.datosNotario);
            if (data.datosEnajenante)
                this.datosEnajenante = new DatosEnajenante_1.DatosEnajenante(data.datosEnajenante);
            if (data.datosAdquiriente)
                this.datosAdquiriente = new DatosAdquiriente_1.DatosAdquiriente(data.datosAdquiriente);
        }
    }
}
exports.NotariosPublicos = NotariosPublicos;
//# sourceMappingURL=NotariosPublicos.js.map