import { MercanciaCCE } from './MercanciaCCE';

export class MercanciasCCE {
    mercancia?: MercanciaCCE[];

    constructor(data?: Partial<MercanciasCCE>) {
        if (data) {
            Object.assign(this, data);
            if (data.mercancia) this.mercancia = data.mercancia.map(m => new MercanciaCCE(m));
        }
    }
}
