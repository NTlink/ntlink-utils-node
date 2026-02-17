export class Retencion {
    impuesto!: string;
    importe!: number;

    constructor(data?: Partial<Retencion>) {
        if (data) Object.assign(this, data);
    }
}
