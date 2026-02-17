export class Leyenda {
    disposicionFiscal?: string;
    norma?: string;
    textoLeyenda?: string;

    constructor(data?: Partial<Leyenda>) {
        if (data) Object.assign(this, data);
    }
}
