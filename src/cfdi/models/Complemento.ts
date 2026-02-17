import { Pagos } from './complementos/pagos/Pagos';
import { TimbreFiscalDigital } from './complementos/timbrefiscaldigital/TimbreFiscalDigital';
import { Nomina } from './complementos/nomina/Nomina';
import { Aerolineas } from './complementos/aerolineas/Aerolineas';
import { Donatarias } from './complementos/donatarias/Donatarias';
import { LeyendasFiscales } from './complementos/leyendasfiscales/LeyendasFiscales';
import { ParcialesConstruccion } from './complementos/parcialesconstruccion/ParcialesConstruccion';
import { VehiculoUsado } from './complementos/vehiculousado/VehiculoUsado';
import { INE } from './complementos/ine/INE';
import { NotariosPublicos } from './complementos/notariospublicos/NotariosPublicos';
import { CartaPorte } from './complementos/cartaporte/CartaPorte';
import { ComercioExterior } from './complementos/comercioexterior/ComercioExterior';

export class Complemento {
    pagos?: Pagos;
    timbreFiscalDigital?: TimbreFiscalDigital;
    nomina?: Nomina;
    leyendasFiscales?: LeyendasFiscales;
    ine?: INE;
    aerolineas?: Aerolineas;
    donatarias?: Donatarias;
    cartaPorte?: CartaPorte;
    comercioExterior?: ComercioExterior;
    parcialesConstruccion?: ParcialesConstruccion;
    notariosPublicos?: NotariosPublicos;
    vehiculoUsado?: VehiculoUsado;

    constructor(data?: Partial<Complemento>) {
        if (data) {
            Object.assign(this, data);
            if (data.pagos) this.pagos = new Pagos(data.pagos);
            if (data.timbreFiscalDigital) this.timbreFiscalDigital = new TimbreFiscalDigital(data.timbreFiscalDigital);
            if (data.nomina) this.nomina = new Nomina(data.nomina);
            if (data.aerolineas) this.aerolineas = new Aerolineas(data.aerolineas);
            if (data.donatarias) this.donatarias = new Donatarias(data.donatarias);
            if (data.cartaPorte) this.cartaPorte = new CartaPorte(data.cartaPorte);
            if (data.comercioExterior) this.comercioExterior = new ComercioExterior(data.comercioExterior);
            if (data.leyendasFiscales) this.leyendasFiscales = new LeyendasFiscales(data.leyendasFiscales);
            if (data.parcialesConstruccion) this.parcialesConstruccion = new ParcialesConstruccion(data.parcialesConstruccion);
            if (data.vehiculoUsado) this.vehiculoUsado = new VehiculoUsado(data.vehiculoUsado);
            if (data.ine) this.ine = new INE(data.ine);
            if (data.notariosPublicos) this.notariosPublicos = new NotariosPublicos(data.notariosPublicos);
        }
    }
}
