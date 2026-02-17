import { Percepcion } from './Percepcion';
import { JubilacionPensionRetiro } from './JubilacionPensionRetiro';
import { SeparacionIndemnizacion } from './SeparacionIndemnizacion';
export declare class Percepciones {
    percepcion: Percepcion[];
    jubilacionPensionRetiro?: JubilacionPensionRetiro;
    separacionIndemnizacion?: SeparacionIndemnizacion;
    totalSueldos?: number;
    totalSeparacionIndemnizacion?: number;
    totalJubilacionPensionRetiro?: number;
    totalGravado: number;
    totalExento: number;
    constructor(data?: Partial<Percepciones>);
}
