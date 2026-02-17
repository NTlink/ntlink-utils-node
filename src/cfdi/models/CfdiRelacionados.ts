import { CfdiRelacionado } from './CfdiRelacionado';

export class CfdiRelacionados {
    cfdiRelacionado!: CfdiRelacionado[];
    tipoRelacion!: string;

    constructor(data?: Partial<CfdiRelacionados>) {
        if (data) {
            Object.assign(this, data);
            if (data.cfdiRelacionado) this.cfdiRelacionado = data.cfdiRelacionado.map(d => new CfdiRelacionado(d));
        }
    }
}
