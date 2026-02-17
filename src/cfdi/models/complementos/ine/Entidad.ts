import { TClaveEntidad } from './TClaveEntidad';
import { TAmbito } from './TAmbito';
import { Contabilidad } from './Contabilidad';

export class Entidad {
    claveEntidad!: TClaveEntidad;
    ambito?: TAmbito;
    contabilidad: Contabilidad[] = [];

    constructor(data?: Partial<Entidad>) {
        if (data) {
            Object.assign(this, data);
            if (data.contabilidad) this.contabilidad = data.contabilidad.map(c => new Contabilidad(c));
        }
    }
}
