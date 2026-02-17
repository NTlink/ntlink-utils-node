import { EmisorCCE } from './EmisorCCE';
import { PropietarioCCE } from './PropietarioCCE';
import { ReceptorCCE } from './ReceptorCCE';
import { DestinatarioCCE } from './DestinatarioCCE';
import { MercanciasCCE } from './MercanciasCCE';
export declare class ComercioExterior {
    version?: string;
    motivoTraslado?: string;
    claveDePedimento?: string;
    certificadoOrigen?: number;
    numCertificadoOrigen?: string;
    numeroExportadorConfiable?: string;
    incoterm?: string;
    observaciones?: string;
    tipoCambioUSD?: number;
    totalUSD?: number;
    emisor?: EmisorCCE;
    propietario?: PropietarioCCE[];
    receptor?: ReceptorCCE;
    destinatario?: DestinatarioCCE[];
    mercancias?: MercanciasCCE;
    constructor(data?: Partial<ComercioExterior>);
}
