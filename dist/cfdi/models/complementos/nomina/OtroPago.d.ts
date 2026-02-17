import { SubsidioAlEmpleo } from './SubsidioAlEmpleo';
import { CompensacionSaldosAFavor } from './CompensacionSaldosAFavor';
export declare class OtroPago {
    subsidioAlEmpleo?: SubsidioAlEmpleo;
    compensacionSaldosAFavor?: CompensacionSaldosAFavor;
    tipoOtroPago: string;
    clave: string;
    concepto: string;
    importe: number;
    constructor(data?: Partial<OtroPago>);
}
