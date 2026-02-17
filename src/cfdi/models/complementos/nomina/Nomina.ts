import { EmisorNomina } from './EmisorNomina';
import { ReceptorNomina } from './ReceptorNomina';
import { Percepciones } from './Percepciones';
import { Deducciones } from './Deducciones';
import { OtroPago } from './OtroPago';
import { Incapacidad } from './Incapacidad';

export class Nomina {
    emisor?: EmisorNomina;
    receptor!: ReceptorNomina;
    percepciones?: Percepciones;
    deducciones?: Deducciones;
    otrosPagos: OtroPago[] = [];
    incapacidades: Incapacidad[] = [];
    version!: string;
    tipoNomina!: string;
    fechaPago!: string;
    fechaInicialPago!: string;
    fechaFinalPago!: string;
    numDiasPagados!: number;
    totalPercepciones?: number;
    totalDeducciones?: number;
    totalOtrosPagos?: number;

    constructor(data?: Partial<Nomina>) {
        if (data) {
            Object.assign(this, data);
            if (data.emisor) this.emisor = new EmisorNomina(data.emisor);
            if (data.receptor) this.receptor = new ReceptorNomina(data.receptor);
            if (data.percepciones) this.percepciones = new Percepciones(data.percepciones);
            if (data.deducciones) this.deducciones = new Deducciones(data.deducciones);
            if (data.otrosPagos) this.otrosPagos = data.otrosPagos.map(o => new OtroPago(o));
            if (data.incapacidades) this.incapacidades = data.incapacidades.map(i => new Incapacidad(i));
        }
    }
}
