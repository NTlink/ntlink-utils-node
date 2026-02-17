import { EntidadSNCF } from './EntidadSNCF';
export declare class Emisor {
    entidadSNCF?: EntidadSNCF;
    curp?: string;
    registroPatronal?: string;
    rfcPatronOrigen?: string;
    constructor(data?: Partial<Emisor>);
}
