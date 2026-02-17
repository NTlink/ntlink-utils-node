import { Traslado } from './Traslado';
import { Retencion } from './Retencion';

export class Impuestos {
    traslados?: Traslado[];
    retenciones?: Retencion[];
    totalImpuestosTrasladados?: number;
    totalImpuestosRetenidos?: number;

    constructor(data?: Partial<Impuestos>) {
        if (data) {
            Object.assign(this, data);
            if (data.traslados) this.traslados = data.traslados.map(d => new Traslado(d));
            if (data.retenciones) this.retenciones = data.retenciones.map(d => new Retencion(d));
        }
    }
}
