export class CompensacionSaldosAFavor {
    saldoAFavor!: number;
    remanenteSalFav!: number;

    constructor(data?: Partial<CompensacionSaldosAFavor>) {
        if (data) Object.assign(this, data);
    }
}
