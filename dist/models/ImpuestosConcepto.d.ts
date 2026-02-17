import { TrasladoConcepto } from './TrasladoConcepto';
import { RetencionConcepto } from './RetencionConcepto';
export declare class ImpuestosConcepto {
    traslados?: TrasladoConcepto[];
    retenciones?: RetencionConcepto[];
    constructor(data?: Partial<ImpuestosConcepto>);
}
