import { Totales } from './Totales';
import { Pago } from './Pago';
export declare class Pagos {
    version: string;
    totales: Totales;
    pagos: Pago[];
    constructor(data?: Partial<Pagos>);
}
