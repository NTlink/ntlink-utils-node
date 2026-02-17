import { EntidadSNCF } from './EntidadSNCF';

export class EmisorNomina {
    entidadSNCF?: EntidadSNCF;
    curp?: string;
    registroPatronal?: string;
    rfcPatronOrigen?: string;

    constructor(data?: Partial<EmisorNomina>) {
        if (data) {
            Object.assign(this, data);
            if (data.entidadSNCF) this.entidadSNCF = new EntidadSNCF(data.entidadSNCF);
        }
    }
}
