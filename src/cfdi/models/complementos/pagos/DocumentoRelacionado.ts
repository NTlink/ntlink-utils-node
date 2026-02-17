import { ImpuestosDR } from './ImpuestosDR';

export class DocumentoRelacionado {
    impuestosDR?: ImpuestosDR;
    idDocumento!: string;
    serie?: string;
    folio?: string;
    monedaDR!: string;
    equivalenciaDR?: number;
    numParcialidad!: number;
    impSaldoAnt!: number;
    impPagado!: number;
    impSaldoInsoluto!: number;
    objetoImpDR!: string;

    constructor(data?: Partial<DocumentoRelacionado>) {
        if (data) {
            Object.assign(this, data);
            if (data.impuestosDR) this.impuestosDR = new ImpuestosDR(data.impuestosDR);
        }
    }
}
