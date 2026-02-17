export class RegimenAduaneroCCP {
    regimenAduanero?: string;

    constructor(data?: Partial<RegimenAduaneroCCP>) {
        if (data) Object.assign(this, data);
    }
}

export class RegimenesAduanerosCP {
    regimenAduaneroCCP?: RegimenAduaneroCCP[];

    constructor(data?: Partial<RegimenesAduanerosCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.regimenAduaneroCCP) this.regimenAduaneroCCP = data.regimenAduaneroCCP.map(r => new RegimenAduaneroCCP(r));
        }
    }
}
