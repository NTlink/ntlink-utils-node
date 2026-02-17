export declare class Receptor {
    rfc: string;
    nombre: string;
    domicilioFiscalReceptor: string;
    residenciaFiscal?: string;
    numRegIdTrib?: string;
    regimenFiscalReceptor: string;
    usoCfdi: string;
    usoCfdiDesc?: string;
    direccion?: string;
    constructor(data?: Partial<Receptor>);
}
