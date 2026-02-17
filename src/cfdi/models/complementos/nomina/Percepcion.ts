import { AccionesOTitulos } from './AccionesOTitulos';
import { HorasExtra } from './HorasExtra';

export class Percepcion {
    accionesOTitulos?: AccionesOTitulos;
    horasExtra?: HorasExtra[];
    tipoPercepcion!: string;
    clave!: string;
    concepto!: string;
    importeGravado!: number;
    importeExento!: number;

    constructor(data?: Partial<Percepcion>) {
        if (data) {
            Object.assign(this, data);
            if (data.accionesOTitulos) this.accionesOTitulos = new AccionesOTitulos(data.accionesOTitulos);
            if (data.horasExtra) this.horasExtra = data.horasExtra.map(h => new HorasExtra(h));
        }
    }
}
