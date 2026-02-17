"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Complemento = void 0;
const Pagos_1 = require("./complementos/pagos/Pagos");
const TimbreFiscalDigital_1 = require("./complementos/timbrefiscaldigital/TimbreFiscalDigital");
const Nomina_1 = require("./complementos/nomina/Nomina");
const Aerolineas_1 = require("./complementos/aerolineas/Aerolineas");
const Donatarias_1 = require("./complementos/donatarias/Donatarias");
const LeyendasFiscales_1 = require("./complementos/leyendasfiscales/LeyendasFiscales");
const ParcialesConstruccion_1 = require("./complementos/parcialesconstruccion/ParcialesConstruccion");
const VehiculoUsado_1 = require("./complementos/vehiculousado/VehiculoUsado");
const INE_1 = require("./complementos/ine/INE");
const NotariosPublicos_1 = require("./complementos/notariospublicos/NotariosPublicos");
const CartaPorte_1 = require("./complementos/cartaporte/CartaPorte");
const ComercioExterior_1 = require("./complementos/comercioexterior/ComercioExterior");
class Complemento {
    constructor(data) {
        if (data) {
            Object.assign(this, data);
            if (data.pagos)
                this.pagos = new Pagos_1.Pagos(data.pagos);
            if (data.timbreFiscalDigital)
                this.timbreFiscalDigital = new TimbreFiscalDigital_1.TimbreFiscalDigital(data.timbreFiscalDigital);
            if (data.nomina)
                this.nomina = new Nomina_1.Nomina(data.nomina);
            if (data.aerolineas)
                this.aerolineas = new Aerolineas_1.Aerolineas(data.aerolineas);
            if (data.donatarias)
                this.donatarias = new Donatarias_1.Donatarias(data.donatarias);
            if (data.cartaPorte)
                this.cartaPorte = new CartaPorte_1.CartaPorte(data.cartaPorte);
            if (data.comercioExterior)
                this.comercioExterior = new ComercioExterior_1.ComercioExterior(data.comercioExterior);
            if (data.leyendasFiscales)
                this.leyendasFiscales = new LeyendasFiscales_1.LeyendasFiscales(data.leyendasFiscales);
            if (data.parcialesConstruccion)
                this.parcialesConstruccion = new ParcialesConstruccion_1.ParcialesConstruccion(data.parcialesConstruccion);
            if (data.vehiculoUsado)
                this.vehiculoUsado = new VehiculoUsado_1.VehiculoUsado(data.vehiculoUsado);
            if (data.ine)
                this.ine = new INE_1.INE(data.ine);
            if (data.notariosPublicos)
                this.notariosPublicos = new NotariosPublicos_1.NotariosPublicos(data.notariosPublicos);
        }
    }
}
exports.Complemento = Complemento;
//# sourceMappingURL=Complemento.js.map