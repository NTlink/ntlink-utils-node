import { OtrosCargos } from './OtrosCargos';

export class Aerolineas {
    version: string = "1.0";
    TUA!: number;
    otrosCargos!: OtrosCargos;

    constructor(data?: Partial<Aerolineas>) {
        if (data) {
            Object.assign(this, data);
            if (data.otrosCargos) this.otrosCargos = new OtrosCargos(data.otrosCargos);
        }
    }
}
