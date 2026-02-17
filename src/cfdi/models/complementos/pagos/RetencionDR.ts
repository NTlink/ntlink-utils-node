import { CTipoFactor } from '../../CTipoFactor';

export class RetencionDR {
    baseDR!: number;
    impuestoDR!: string;
    tipoFactorDR!: CTipoFactor;
    tasaOCuotaDR!: number;
    importeDR!: number;

    constructor(data?: Partial<RetencionDR>) {
        if (data) Object.assign(this, data);
    }
}
