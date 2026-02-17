import { Totales } from './Totales';
import { Pago } from './Pago';

export class Pagos {
    version: string = "2.0";
    totales!: Totales;
    pagos!: Pago[];

    constructor(data?: Partial<Pagos>) {
        if (data) {
            Object.assign(this, data);
            if (data.totales) this.totales = new Totales(data.totales);
            if (data.pagos) this.pagos = data.pagos.map(p => new Pago(p));
        }
    }
}
