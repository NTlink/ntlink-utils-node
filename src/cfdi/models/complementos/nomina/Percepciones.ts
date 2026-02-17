import { Percepcion } from './Percepcion';
import { JubilacionPensionRetiro } from './JubilacionPensionRetiro';
import { SeparacionIndemnizacion } from './SeparacionIndemnizacion';

export class Percepciones {
    percepcion: Percepcion[] = [];
    jubilacionPensionRetiro?: JubilacionPensionRetiro;
    separacionIndemnizacion?: SeparacionIndemnizacion;
    totalSueldos?: number;
    totalSeparacionIndemnizacion?: number;
    totalJubilacionPensionRetiro?: number;
    totalGravado!: number;
    totalExento!: number;

    constructor(data?: Partial<Percepciones>) {
        if (data) {
            Object.assign(this, data);
            if (data.percepcion) this.percepcion = data.percepcion.map(p => new Percepcion(p));
            if (data.jubilacionPensionRetiro) this.jubilacionPensionRetiro = new JubilacionPensionRetiro(data.jubilacionPensionRetiro);
            if (data.separacionIndemnizacion) this.separacionIndemnizacion = new SeparacionIndemnizacion(data.separacionIndemnizacion);
        }
    }
}
