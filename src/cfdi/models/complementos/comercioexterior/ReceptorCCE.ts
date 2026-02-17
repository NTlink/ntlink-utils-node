import { DomicilioCCE } from './DomicilioCCE';

export class ReceptorCCE {
    domicilio?: DomicilioCCE;
    numRegIdTrib?: string;

    constructor(data?: Partial<ReceptorCCE>) {
        if (data) {
            Object.assign(this, data);
            if (data.domicilio) this.domicilio = new DomicilioCCE(data.domicilio);
        }
    }
}
