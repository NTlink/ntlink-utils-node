export class PartesTransporteCP {
    parteTransporte?: string;

    constructor(data?: Partial<PartesTransporteCP>) {
        if (data) Object.assign(this, data);
    }
}
