export class CuentaPredial {
    numero!: string;

    constructor(data?: Partial<CuentaPredial>) {
        if (data) Object.assign(this, data);
    }
}
