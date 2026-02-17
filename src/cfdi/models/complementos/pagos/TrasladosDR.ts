import { TrasladoDR } from './TrasladoDR';

export class TrasladosDR {
    trasladoDR?: TrasladoDR[];

    constructor(data?: Partial<TrasladosDR>) {
        if (data) Object.assign(this, data);
        if (data?.trasladoDR) this.trasladoDR = data.trasladoDR.map(item => new TrasladoDR(item));
    }
}
