export class TrasladoConcepto {
    base!: number;
    impuesto!: string;
    tipoFactor!: string;
    tasaOCuota!: number;
    importe!: number;

    constructor(data?: Partial<TrasladoConcepto>) {
        if (data) Object.assign(this, data);
    }
}
