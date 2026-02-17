import { TiposFiguraCP } from './TiposFiguraCP';

export class FiguraTransporteCP {
    tiposFigura?: TiposFiguraCP[];

    constructor(data?: Partial<FiguraTransporteCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.tiposFigura) this.tiposFigura = data.tiposFigura.map(t => new TiposFiguraCP(t));
        }
    }
}
