export class Cargo {
    codigoCargo!: string;
    importe!: number;

    constructor(data?: Partial<Cargo>) {
        if (data) Object.assign(this, data);
    }
}
