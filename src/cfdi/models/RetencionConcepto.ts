export class RetencionConcepto {
    base!: number;
    impuesto!: string;
    tipoFactor!: string;
    tasaOCuota!: number;
    importe!: number;

    constructor(data?: Partial<RetencionConcepto>) {
        if (data) Object.assign(this, data);
    }
}
