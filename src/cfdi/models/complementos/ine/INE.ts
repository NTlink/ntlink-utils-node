import { TTipoProc } from './TTipoProc';
import { TTipoComite } from './TTipoComite';
import { Entidad } from './Entidad';

export class INE {
    version: string = "1.1";
    tipoProceso!: TTipoProc;
    tipoComite?: TTipoComite;
    idContabilidad?: number;
    entidad: Entidad[] = [];

    constructor(data?: Partial<INE>) {
        if (data) {
            Object.assign(this, data);
            if (data.entidad) this.entidad = data.entidad.map(e => new Entidad(e));
        }
    }
}
