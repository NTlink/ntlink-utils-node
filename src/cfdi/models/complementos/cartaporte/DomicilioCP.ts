export class DomicilioCP {
    calle?: string;
    numeroExterior?: string;
    numeroInterior?: string;
    colonia?: string;
    localidad?: string;
    referencia?: string;
    municipio?: string;
    estado?: string;
    pais?: string;
    codigoPostal?: string;

    constructor(data?: Partial<DomicilioCP>) {
        if (data) Object.assign(this, data);
    }
}
