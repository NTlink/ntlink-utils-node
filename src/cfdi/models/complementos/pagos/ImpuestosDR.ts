import { RetencionesDR } from './RetencionesDR';
import { TrasladosDR } from './TrasladosDR';

export class ImpuestosDR {
    retencionesDR?: RetencionesDR;
    trasladosDR?: TrasladosDR;

    constructor(data?: Partial<ImpuestosDR>) {
        if (data) {
            Object.assign(this, data);
            if (data.retencionesDR) this.retencionesDR = new RetencionesDR(data.retencionesDR);
            if (data.trasladosDR) this.trasladosDR = new TrasladosDR(data.trasladosDR);
        }
    }
}
