import { Deduccion } from './Deduccion';

export class Deducciones {
    deduccion: Deduccion[] = [];
    totalOtrasDeducciones?: number;
    totalImpuestosRetenidos?: number;

    constructor(data?: Partial<Deducciones>) {
        if (data) {
            Object.assign(this, data);
            if (data.deduccion) this.deduccion = data.deduccion.map(d => new Deduccion(d));
        }
    }
}
