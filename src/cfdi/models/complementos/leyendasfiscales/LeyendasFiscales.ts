import { Leyenda } from './Leyenda';

export class LeyendasFiscales {
    version: string = "1.0";
    leyenda: Leyenda[] = [];

    constructor(data?: Partial<LeyendasFiscales>) {
        if (data) {
            Object.assign(this, data);
            if (data.leyenda) this.leyenda = data.leyenda.map(l => new Leyenda(l));
        }
    }
}
