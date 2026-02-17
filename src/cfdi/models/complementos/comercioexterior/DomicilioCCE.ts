import { CPais } from './CPais';

export class DomicilioCCE {
    calle?: string;
    numeroExterior?: string;
    numeroInterior?: string;
    colonia?: string;
    localidad?: string;
    referencia?: string;
    municipio?: string;
    estado?: string;
    pais?: CPais;
    codigoPostal?: string;

    constructor(data?: Partial<DomicilioCCE>) {
        if (data) Object.assign(this, data);
    }
}
