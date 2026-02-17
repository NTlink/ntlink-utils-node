export class TrasladoP {
    baseP!: number;
    impuestoP!: string;
    tipoFactorP!: string;
    tasaOCuotaP?: number;
    importeP?: number;

    constructor(data?: Partial<TrasladoP>) {
        if (data) Object.assign(this, data);
    }
}
