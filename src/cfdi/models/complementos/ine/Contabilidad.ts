export class Contabilidad {
    idContabilidad!: number;

    constructor(data?: Partial<Contabilidad>) {
        if (data) Object.assign(this, data);
    }
}
