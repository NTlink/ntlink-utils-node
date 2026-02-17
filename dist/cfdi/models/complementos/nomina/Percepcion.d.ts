import { AccionesOTitulos } from './AccionesOTitulos';
import { HorasExtra } from './HorasExtra';
export declare class Percepcion {
    accionesOTitulos?: AccionesOTitulos;
    horasExtra?: HorasExtra[];
    tipoPercepcion: string;
    clave: string;
    concepto: string;
    importeGravado: number;
    importeExento: number;
    constructor(data?: Partial<Percepcion>);
}
