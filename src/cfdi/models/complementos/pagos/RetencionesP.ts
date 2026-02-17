import { RetencionP } from './RetencionP';

export class RetencionesP {
    retencionP!: RetencionP[];

    constructor(data?: Partial<RetencionesP>) {
        if (data) {
            Object.assign(this, data);
            if (data.retencionP) this.retencionP = data.retencionP.map(item => new RetencionP(item));
        }
    }
}
