import { EmisorCCE } from './EmisorCCE';
import { PropietarioCCE } from './PropietarioCCE';
import { ReceptorCCE } from './ReceptorCCE';
import { DestinatarioCCE } from './DestinatarioCCE';
import { MercanciasCCE } from './MercanciasCCE';
import { CClavePedimento } from './CClavePedimento';
import { CINCOTERM } from './CINCOTERM';

export class ComercioExterior {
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

    constructor(data?: Partial<ComercioExterior>) {
        if (data) {
            Object.assign(this, data);
            if (data.emisor) this.emisor = new EmisorCCE(data.emisor);
            if (data.propietario) this.propietario = data.propietario.map(p => new PropietarioCCE(p));
            if (data.receptor) this.receptor = new ReceptorCCE(data.receptor);
            if (data.destinatario) this.destinatario = data.destinatario.map(d => new DestinatarioCCE(d));
            if (data.mercancias) this.mercancias = new MercanciasCCE(data.mercancias);
        }
    }
}
