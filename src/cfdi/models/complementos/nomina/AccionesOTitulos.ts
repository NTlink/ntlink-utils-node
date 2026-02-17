export class AccionesOTitulos {
    valorMercado!: number;
    precioAlOtorgarse!: number;

    constructor(data?: Partial<AccionesOTitulos>) {
        if (data) Object.assign(this, data);
    }
}
