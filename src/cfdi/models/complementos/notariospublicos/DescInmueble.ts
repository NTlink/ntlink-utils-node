export class DescInmueble {
    tipoInmueble?: string;
    calle?: string;
    noExterior?: string;
    noInterior?: string;
    colonia?: string;
    localidad?: string;
    referencia?: string;
    municipio?: string;
    estado?: string;
    pais?: string;
    codigoPostal?: string;

    constructor(data?: Partial<DescInmueble>) {
        if (data) Object.assign(this, data);
    }
}
