import { Emisor } from './Emisor';
import { Receptor } from './Receptor';
import { Concepto } from './Concepto';
import { Impuestos } from './Impuestos';
import { Complemento } from './Complemento';
import { InformacionGlobal } from './InformacionGlobal';
import { CfdiRelacionados } from './CfdiRelacionados';

export class Cfdi {
    version: string = "4.0";
    serie?: string;
    folio?: string;
    fecha?: string;
    sello?: string;
    formaPago?: string;
    formaPagoDesc?: string;
    metodoPago?: string;
    metodoPagoDesc?: string;
    noCertificado?: string;
    certificado?: string;
    condicionesDePago?: string;
    subtotal: number = 0;
    descuento?: number;
    total: number = 0;
    moneda!: string;
    monedaDesc?: string;
    tipoCambio?: number;
    tipoDeComprobante!: string;
    tipoDeComprobanteDesc?: string;
    exportacion!: string;
    exportacionDesc?: string;
    lugarExpedicion!: string;
    confirmacion?: string;
    informacionGlobal?: InformacionGlobal;
    cfdiRelacionados?: CfdiRelacionados;
    emisor!: Emisor;
    receptor!: Receptor;
    conceptos!: Concepto[];
    impuestos?: Impuestos;
    complemento?: Complemento;

    constructor(data?: Partial<Cfdi>) {
        if (data) {
            Object.assign(this, data);
            if (data.informacionGlobal) this.informacionGlobal = new InformacionGlobal(data.informacionGlobal);
            if (data.cfdiRelacionados) this.cfdiRelacionados = new CfdiRelacionados(data.cfdiRelacionados);
            if (data.emisor) this.emisor = new Emisor(data.emisor);
            if (data.receptor) this.receptor = new Receptor(data.receptor);
            if (data.conceptos) this.conceptos = data.conceptos.map(c => new Concepto(c));
            if (data.impuestos) this.impuestos = new Impuestos(data.impuestos);
            if (data.complemento) this.complemento = new Complemento(data.complemento);
        }
    }
}
