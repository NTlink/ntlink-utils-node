import { PartesTransporteCP } from './PartesTransporteCP';
import { DomicilioCP } from './DomicilioCP';

export class TiposFiguraCP {
    partesTransporte?: PartesTransporteCP[];
    domicilio?: DomicilioCP;
    tipoFigura?: string;
    rfcFigura?: string;
    numLicencia?: string;
    nombreFigura?: string;
    numRegIdTribFigura?: string;
    residenciaFiscalFigura?: string;

    constructor(data?: Partial<TiposFiguraCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.partesTransporte) this.partesTransporte = data.partesTransporte.map(p => new PartesTransporteCP(p));
            if (data.domicilio) this.domicilio = new DomicilioCP(data.domicilio);
        }
    }
}
