import { ImpuestosDR } from './ImpuestosDR';
export declare class DocumentoRelacionado {
    impuestosDR?: ImpuestosDR;
    idDocumento: string;
    serie?: string;
    folio?: string;
    monedaDR: string;
    equivalenciaDR?: number;
    numParcialidad: number;
    impSaldoAnt: number;
    impPagado: number;
    impSaldoInsoluto: number;
    objetoImpDR: string;
    constructor(data?: Partial<DocumentoRelacionado>);
}
