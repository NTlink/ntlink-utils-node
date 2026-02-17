import { InformacionAduanera } from './InformacionAduanera';

export class Parte {
    informacionAduanera!: InformacionAduanera;
    noIdentificacion?: string;
    claveProdServ!: string;
    cantidad: number = 1;
    unidad?: string;
    descripcion!: string;
    valorUnitario?: number = 1;
    importe?: number = 1;

    constructor(data?: Partial<Parte>) {
        if (data) Object.assign(this, data);
    }
}
