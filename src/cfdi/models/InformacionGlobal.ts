export class InformacionGlobal {
    periodicidad!: string;
    meses!: string;
    anio!: number;
    periodicidadDesc?: string;
    mesesDesc?: string;

    constructor(data?: Partial<InformacionGlobal>) {
        if (data) Object.assign(this, data);
    }
}
