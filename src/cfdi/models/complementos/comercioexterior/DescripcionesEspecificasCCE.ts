export class DescripcionesEspecificasCCE {
    marca?: string;
    modelo?: string;
    subModelo?: string;
    numeroSerie?: string;

    constructor(data?: Partial<DescripcionesEspecificasCCE>) {
        if (data) Object.assign(this, data);
    }
}
