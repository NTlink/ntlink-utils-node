import { PartesTransporteCP } from './PartesTransporteCP';
import { DomicilioCP } from './DomicilioCP';
export declare class TiposFiguraCP {
    partesTransporte?: PartesTransporteCP[];
    domicilio?: DomicilioCP;
    tipoFigura?: string;
    rfcFigura?: string;
    numLicencia?: string;
    nombreFigura?: string;
    numRegIdTribFigura?: string;
    residenciaFiscalFigura?: string;
    constructor(data?: Partial<TiposFiguraCP>);
}
