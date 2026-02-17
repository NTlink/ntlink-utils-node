import { SubContratacion } from './SubContratacion';
export declare class Receptor {
    subContratacion?: SubContratacion[];
    curp: string;
    numSeguridadSocial?: string;
    fechaInicioRelLaboral?: string;
    antigüedad?: string;
    tipoContrato: string;
    sindicalizado?: string;
    tipoJornada?: string;
    tipoRegimen: string;
    numEmpleado: string;
    departamento?: string;
    puesto?: string;
    riesgoPuesto?: string;
    periodicidadPago: string;
    banco?: string;
    cuentaBancaria?: number;
    salarioBaseCotApor?: number;
    salarioDiarioIntegrado?: number;
    claveEntFed: string;
    constructor(data?: Partial<Receptor>);
}
