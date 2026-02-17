import { TrasladoConcepto } from './TrasladoConcepto';
import { RetencionConcepto } from './RetencionConcepto';

export class ImpuestosConcepto {
    traslados?: TrasladoConcepto[];
    retenciones?: RetencionConcepto[];

    constructor(data?: Partial<ImpuestosConcepto>) {
        if (data) {
            Object.assign(this, data);
            if (data.traslados) this.traslados = data.traslados.map(d => new TrasladoConcepto(d));
            if (data.retenciones) this.retenciones = data.retenciones.map(d => new RetencionConcepto(d));
        }
    }
}
