export class Inmueble {
    calle!: string;
    noExterior?: string;
    noInterior?: string;
    colonia?: string;
    localidad?: string;
    referencia?: string;
    municipio?: string;
    estado?: string;
    codigoPostal!: string;

    constructor(data?: Partial<Inmueble>) {
        if (data) Object.assign(this, data);
    }
}
