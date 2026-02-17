import { RegimenesAduanerosCP } from './RegimenesAduanerosCP';
import { UbicacionesCP } from './UbicacionesCP';
import { MercanciasCP } from './MercanciasCP';
import { FiguraTransporteCP } from './FiguraTransporteCP';
export declare class CartaPorte {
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
    constructor(data?: Partial<CartaPorte>);
}
