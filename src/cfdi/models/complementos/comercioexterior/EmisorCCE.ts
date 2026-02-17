import { DomicilioCCE } from './DomicilioCCE';

export class EmisorCCE {
    domicilio?: DomicilioCCE;
    curp?: string;

    constructor(data?: Partial<EmisorCCE>) {
        if (data) {
            Object.assign(this, data);
            if (data.domicilio) this.domicilio = new DomicilioCCE(data.domicilio);
        }
    }
}
