import { DocumentoRelacionado } from './DocumentoRelacionado';
import { ImpuestosP } from './ImpuestosP';

export class Pago {
    relacionados?: DocumentoRelacionado[];
    impuestosP?: ImpuestosP;
    fechaPago!: string;
    formaDePagoP!: string;
    monedaP!: string;
    tipoCambioP?: string;
    monto!: number;
    numOperacion?: string;
    rfcEmisorCtaOrd?: string;
    nomBancoOrdExt?: string;
    ctaOrdenante?: string;
    rfcEmisorCtaBen?: string;
    ctaBeneficiario?: string;
    tipoCadPago?: string;
    certPago?: any; // Byte array in Java, treated as any or Buffer or base64 string
    cadPago?: string;
    selloPago?: any; // Byte array in Java

    constructor(data?: Partial<Pago>) {
        if (data) {
            Object.assign(this, data);
            if (data.relacionados) this.relacionados = data.relacionados.map(r => new DocumentoRelacionado(r));
            if (data.impuestosP) this.impuestosP = new ImpuestosP(data.impuestosP);
        }
    }
}
