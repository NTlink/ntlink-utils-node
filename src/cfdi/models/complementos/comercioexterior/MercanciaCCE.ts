import { DescripcionesEspecificasCCE } from './DescripcionesEspecificasCCE';

export class MercanciaCCE {
    descripcionesEspecificas?: DescripcionesEspecificasCCE[];
    noIdentificacion?: string;
    fraccionArancelaria?: string;
    cantidadAduana?: number;
    unidadAduana?: string;
    valorUnitarioAduana?: number;
    valorDolares?: number;

    constructor(data?: Partial<MercanciaCCE>) {
        if (data) {
            Object.assign(this, data);
            if (data.descripcionesEspecificas) this.descripcionesEspecificas = data.descripcionesEspecificas.map(d => new DescripcionesEspecificasCCE(d));
        }
    }
}
