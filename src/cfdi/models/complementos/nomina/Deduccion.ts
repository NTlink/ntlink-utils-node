export class Deduccion {
    tipoDeduccion!: string;
    clave!: string;
    concepto!: string;
    importe!: number;

    constructor(data?: Partial<Deduccion>) {
        if (data) Object.assign(this, data);
    }
}
