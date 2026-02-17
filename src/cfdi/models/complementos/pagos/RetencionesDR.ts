import { RetencionDR } from './RetencionDR';

export class RetencionesDR {
    retencionDR?: RetencionDR[];

    constructor(data?: Partial<RetencionesDR>) {
        if (data) Object.assign(this, data);
        if (data?.retencionDR) this.retencionDR = data.retencionDR.map(item => new RetencionDR(item));
    }
}
