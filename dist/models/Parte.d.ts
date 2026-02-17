import { InformacionAduanera } from './InformacionAduanera';
export declare class Parte {
    informacionAduanera: InformacionAduanera;
    noIdentificacion?: string;
    claveProdServ: string;
    cantidad: number;
    unidad?: string;
    descripcion: string;
    valorUnitario?: number;
    importe?: number;
    constructor(data?: Partial<Parte>);
}
