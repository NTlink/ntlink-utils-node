export class JubilacionPensionRetiro {
    totalUnaExhibicion?: number;
    totalParcialidad?: number;
    montoDiario?: number;
    ingresoAcumulable!: number;
    ingresoNoAcumulable!: number;

    constructor(data?: Partial<JubilacionPensionRetiro>) {
        if (data) Object.assign(this, data);
    }
}
