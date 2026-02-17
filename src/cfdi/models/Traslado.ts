export class Traslado {
    base!: number;
    impuesto!: string;
    tipoFactor!: string;
    tasaOCuota?: number;
    importe?: number;

    constructor(data?: Partial<Traslado>) {
        if (data) Object.assign(this, data);
    }
}
