import { DocumentoRelacionado } from './DocumentoRelacionado';
import { ImpuestosP } from './ImpuestosP';
export declare class Pago {
    relacionados?: DocumentoRelacionado[];
    impuestosP?: ImpuestosP;
    fechaPago: string;
    formaDePagoP: string;
    monedaP: string;
    tipoCambioP?: string;
    monto: number;
    numOperacion?: string;
    rfcEmisorCtaOrd?: string;
    nomBancoOrdExt?: string;
    ctaOrdenante?: string;
    rfcEmisorCtaBen?: string;
    ctaBeneficiario?: string;
    tipoCadPago?: string;
    certPago?: any;
    cadPago?: string;
    selloPago?: any;
    constructor(data?: Partial<Pago>);
}
