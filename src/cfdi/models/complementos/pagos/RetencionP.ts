export class RetencionP {
    impuestoP!: string;
    importeP!: number;

    constructor(data?: Partial<RetencionP>) {
        if (data) Object.assign(this, data);
    }
}
