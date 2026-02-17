import { EntidadSNCF } from './EntidadSNCF';
export declare class EmisorNomina {
    entidadSNCF?: EntidadSNCF;
    curp?: string;
    registroPatronal?: string;
    rfcPatronOrigen?: string;
    constructor(data?: Partial<EmisorNomina>);
}
