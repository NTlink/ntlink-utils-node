export class SubsidioAlEmpleo {
    subsidioCausado!: number;

    constructor(data?: Partial<SubsidioAlEmpleo>) {
        if (data) Object.assign(this, data);
    }
}
