import { CPais } from './CPais';

export class PropietarioCCE {
    numRegIdTrib?: string;
    residenciaFiscal?: CPais;

    constructor(data?: Partial<PropietarioCCE>) {
        if (data) Object.assign(this, data);
    }
}
