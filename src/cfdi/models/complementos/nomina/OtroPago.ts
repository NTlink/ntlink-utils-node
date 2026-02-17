import { SubsidioAlEmpleo } from './SubsidioAlEmpleo';
import { CompensacionSaldosAFavor } from './CompensacionSaldosAFavor';

export class OtroPago {
    subsidioAlEmpleo?: SubsidioAlEmpleo;
    compensacionSaldosAFavor?: CompensacionSaldosAFavor;
    tipoOtroPago!: string;
    clave!: string;
    concepto!: string;
    importe!: number;

    constructor(data?: Partial<OtroPago>) {
        if (data) {
            Object.assign(this, data);
            if (data.subsidioAlEmpleo) this.subsidioAlEmpleo = new SubsidioAlEmpleo(data.subsidioAlEmpleo);
            if (data.compensacionSaldosAFavor) this.compensacionSaldosAFavor = new CompensacionSaldosAFavor(data.compensacionSaldosAFavor);
        }
    }
}
