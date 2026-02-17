import { ImpuestosConcepto } from './ImpuestosConcepto';
import { ACuentaTerceros } from './ACuentaTerceros';
import { InformacionAduanera } from './InformacionAduanera';
import { CuentaPredial } from './CuentaPredial';
import { Parte } from './Parte';

export class Concepto {
    claveProdServ!: string;
    claveProdServDesc?: string;
    noIdentificacion?: string;
    cantidad!: number;
    claveUnidad!: string;
    unidad?: string;
    descripcion!: string;
    valorUnitario!: number;
    importe!: number;
    descuento?: number;
    objetoImp!: string;
    objetoImpDesc?: string;
    impuestos?: ImpuestosConcepto;
    aCuentaTerceros?: ACuentaTerceros;
    informacionAduanera?: InformacionAduanera;
    cuentaPredial?: CuentaPredial;
    parte?: Parte;

    constructor(data?: Partial<Concepto>) {
        if (data) {
            Object.assign(this, data);
            if (data.impuestos) this.impuestos = new ImpuestosConcepto(data.impuestos);
            if (data.aCuentaTerceros) this.aCuentaTerceros = new ACuentaTerceros(data.aCuentaTerceros);
            if (data.informacionAduanera) this.informacionAduanera = new InformacionAduanera(data.informacionAduanera);
            if (data.cuentaPredial) this.cuentaPredial = new CuentaPredial(data.cuentaPredial);
            if (data.parte) this.parte = new Parte(data.parte);
        }
    }
}
