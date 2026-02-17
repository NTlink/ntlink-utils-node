export class DatosNotario {
    curp?: string;
    numNotaria!: number;
    entidadFederativa?: string;
    adscripcion?: string;

    constructor(data?: Partial<DatosNotario>) {
        if (data) Object.assign(this, data);
    }
}
