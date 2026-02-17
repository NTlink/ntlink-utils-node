import { DomicilioCCE } from './DomicilioCCE';

export class DestinatarioCCE {
    domicilio?: DomicilioCCE[];
    numRegIdTrib?: string;
    nombre?: string;

    constructor(data?: Partial<DestinatarioCCE>) {
        if (data) {
            Object.assign(this, data);
            if (data.domicilio) this.domicilio = data.domicilio.map(d => new DomicilioCCE(d));
        }
    }
}
