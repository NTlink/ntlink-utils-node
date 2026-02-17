import { CPais } from './CPais';
export declare class DomicilioCCE {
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
    constructor(data?: Partial<DomicilioCCE>);
}
