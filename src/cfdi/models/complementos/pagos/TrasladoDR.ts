import { CTipoFactor } from '../../CTipoFactor';

export class TrasladoDR {
    baseDR!: number;
    impuestoDR!: string;
    tipoFactorDR!: CTipoFactor;
    tasaOCuotaDR!: number;
    importeDR!: number;

    constructor(data?: Partial<TrasladoDR>) {
        if (data) Object.assign(this, data);
    }
}
