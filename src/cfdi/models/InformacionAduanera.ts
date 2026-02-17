export class InformacionAduanera {
    numeroPedimento!: string;

    constructor(data?: Partial<InformacionAduanera>) {
        if (data) Object.assign(this, data);
    }
}
