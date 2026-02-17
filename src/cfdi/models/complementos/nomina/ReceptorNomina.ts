import { SubContratacion } from './SubContratacion';

export class ReceptorNomina {
    subContratacion?: SubContratacion[];
    curp!: string;
    numSeguridadSocial?: string;
    fechaInicioRelLaboral?: string;
    antigüedad?: string;
    tipoContrato!: string;
    sindicalizado?: string;
    tipoJornada?: string;
    tipoRegimen!: string;
    numEmpleado!: string;
    departamento?: string;
    puesto?: string;
    riesgoPuesto?: string;
    periodicidadPago!: string;
    banco?: string;
    cuentaBancaria?: number; // Using number for BigInteger
    salarioBaseCotApor?: number;
    salarioDiarioIntegrado?: number;
    claveEntFed!: string;

    constructor(data?: Partial<ReceptorNomina>) {
        if (data) {
            Object.assign(this, data);
            if (data.subContratacion) this.subContratacion = data.subContratacion.map(s => new SubContratacion(s));
        }
    }
}
