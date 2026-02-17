import { Traslado } from './Traslado';
import { Retencion } from './Retencion';
export declare class Impuestos {
    traslados?: Traslado[];
    retenciones?: Retencion[];
    totalImpuestosTrasladados?: number;
    totalImpuestosRetenidos?: number;
    constructor(data?: Partial<Impuestos>);
}
