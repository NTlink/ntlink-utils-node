export class Emisor {
    rfc!: string;
    nombre!: string;
    regimenFiscal!: string;
    facAtrAdquirente?: string;
    direccion?: string;

    constructor(data?: Partial<Emisor>) {
        if (data) {
            Object.assign(this, data);
        }
    }
}
