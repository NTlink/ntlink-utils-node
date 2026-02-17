import { CTipoFactor } from '../../CTipoFactor';
export declare class RetencionDR {
    baseDR: number;
    impuestoDR: string;
    tipoFactorDR: CTipoFactor;
    tasaOCuotaDR: number;
    importeDR: number;
    constructor(data?: Partial<RetencionDR>);
}
