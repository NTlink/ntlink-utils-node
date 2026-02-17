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
export declare class Complemento {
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
    constructor(data?: Partial<Complemento>);
}
