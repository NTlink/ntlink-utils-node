export class ACuentaTerceros {
    rfcACuentaTerceros!: string;
    nombreACuentaTerceros!: string;
    regimenFiscalACuentaTerceros!: string;
    domicilioFiscalACuentaTerceros!: string;

    constructor(data?: Partial<ACuentaTerceros>) {
        if (data) Object.assign(this, data);
    }
}
