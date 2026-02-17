import { ImpuestosConcepto } from './ImpuestosConcepto';
import { ACuentaTerceros } from './ACuentaTerceros';
import { InformacionAduanera } from './InformacionAduanera';
import { CuentaPredial } from './CuentaPredial';
import { Parte } from './Parte';
export declare class Concepto {
    claveProdServ: string;
    claveProdServDesc?: string;
    noIdentificacion?: string;
    cantidad: number;
    claveUnidad: string;
    unidad?: string;
    descripcion: string;
    valorUnitario: number;
    importe: number;
    descuento?: number;
    objetoImp: string;
    objetoImpDesc?: string;
    impuestos?: ImpuestosConcepto;
    aCuentaTerceros?: ACuentaTerceros;
    informacionAduanera?: InformacionAduanera;
    cuentaPredial?: CuentaPredial;
    parte?: Parte;
    constructor(data?: Partial<Concepto>);
}
