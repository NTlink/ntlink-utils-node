export class TimbreFiscalDigital {
    version: string = "1.1";
    uuid!: string;
    fechaTimbrado!: string;
    selloCFD!: string;
    rfcProvCertif!: string;
    selloSAT!: string;
    noCertificadoSAT!: string;

    constructor(data?: Partial<TimbreFiscalDigital>) {
        if (data) Object.assign(this, data);
    }
}
