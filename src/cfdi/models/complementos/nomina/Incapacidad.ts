export class Incapacidad {
    diasIncapacidad!: number;
    tipoIncapacidad!: string;
    importeMonetario?: number;

    constructor(data?: Partial<Incapacidad>) {
        if (data) Object.assign(this, data);
    }
}
