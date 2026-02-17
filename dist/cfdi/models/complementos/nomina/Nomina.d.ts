import { EmisorNomina } from './EmisorNomina';
import { ReceptorNomina } from './ReceptorNomina';
import { Percepciones } from './Percepciones';
import { Deducciones } from './Deducciones';
import { OtroPago } from './OtroPago';
import { Incapacidad } from './Incapacidad';
export declare class Nomina {
    emisor?: EmisorNomina;
    receptor: ReceptorNomina;
    percepciones?: Percepciones;
    deducciones?: Deducciones;
    otrosPagos: OtroPago[];
    incapacidades: Incapacidad[];
    version: string;
    tipoNomina: string;
    fechaPago: string;
    fechaInicialPago: string;
    fechaFinalPago: string;
    numDiasPagados: number;
    totalPercepciones?: number;
    totalDeducciones?: number;
    totalOtrosPagos?: number;
    constructor(data?: Partial<Nomina>);
}
