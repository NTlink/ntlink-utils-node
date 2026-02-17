export class SeparacionIndemnizacion {
    totalPagado!: number;
    numAñosServicio!: number;
    ultimoSueldoMensOrd!: number;
    ingresoAcumulable!: number;
    ingresoNoAcumulable!: number;

    constructor(data?: Partial<SeparacionIndemnizacion>) {
        if (data) Object.assign(this, data);
    }
}
