import { TTipoProc } from './TTipoProc';
import { TTipoComite } from './TTipoComite';
import { Entidad } from './Entidad';
export declare class INE {
    version: string;
    tipoProceso: TTipoProc;
    tipoComite?: TTipoComite;
    idContabilidad?: number;
    entidad: Entidad[];
    constructor(data?: Partial<INE>);
}
