import { RegimenesAduanerosCP } from './RegimenesAduanerosCP';
import { UbicacionesCP } from './UbicacionesCP';
import { MercanciasCP } from './MercanciasCP';
import { FiguraTransporteCP } from './FiguraTransporteCP';

export class CartaPorte {
    version?: string;
    idCCP?: string;
    transpInternac?: string;
    entradaSalidaMerc?: string;
    paisOrigenDestino?: string;
    viaEntradaSalida?: string;
    totalDistRec?: number;
    registroISTMO?: string;
    ubicacionPoloOrigen?: string;
    ubicacionPoloDestino?: string;

    regimenesAduaneros?: RegimenesAduanerosCP;
    ubicaciones?: UbicacionesCP;
    mercancias?: MercanciasCP;
    figuraTransporte?: FiguraTransporteCP;

    constructor(data?: Partial<CartaPorte>) {
        if (data) {
            Object.assign(this, data);
            if (data.regimenesAduaneros) this.regimenesAduaneros = new RegimenesAduanerosCP(data.regimenesAduaneros);
            if (data.ubicaciones) this.ubicaciones = new UbicacionesCP(data.ubicaciones);
            if (data.mercancias) this.mercancias = new MercanciasCP(data.mercancias);
            if (data.figuraTransporte) this.figuraTransporte = new FiguraTransporteCP(data.figuraTransporte);
        }
    }
}
