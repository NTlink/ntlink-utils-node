import { DescripcionesEspecificasCCE } from './DescripcionesEspecificasCCE';
export declare class MercanciaCCE {
    descripcionesEspecificas?: DescripcionesEspecificasCCE[];
    noIdentificacion?: string;
    fraccionArancelaria?: string;
    cantidadAduana?: number;
    unidadAduana?: string;
    valorUnitarioAduana?: number;
    valorDolares?: number;
    constructor(data?: Partial<MercanciaCCE>);
}
