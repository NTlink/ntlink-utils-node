export class Donatarias {
    version: string = "1.1";
    noAutorizacion!: string;
    fechaAutorizacion!: string;
    leyenda!: string;

    constructor(data?: Partial<Donatarias>) {
        if (data) Object.assign(this, data);
    }
}
