export class TInformacionAduanera {
    numero!: string;
    fecha!: string;
    aduana?: string;

    constructor(data?: Partial<TInformacionAduanera>) {
        if (data) Object.assign(this, data);
    }
}
