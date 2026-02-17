import { RetencionesP } from './RetencionesP';
import { TrasladosP } from './TrasladosP';

export class ImpuestosP {
    retencionesP?: RetencionesP;
    trasladosP?: TrasladosP;

    constructor(data?: Partial<ImpuestosP>) {
        if (data) {
            Object.assign(this, data);
            if (data.retencionesP) this.retencionesP = new RetencionesP(data.retencionesP);
            if (data.trasladosP) this.trasladosP = new TrasladosP(data.trasladosP);
        }
    }
}
