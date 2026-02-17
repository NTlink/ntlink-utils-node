export class SubContratacion {
    rfcLabora!: string;
    porcentajeTiempo!: number;

    constructor(data?: Partial<SubContratacion>) {
        if (data) Object.assign(this, data);
    }
}
