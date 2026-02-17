export class Totales {
    totalRetencionesIVA?: number;
    totalRetencionesISR?: number;
    totalRetencionesIEPS?: number;
    totalTrasladosBaseIVA16?: number;
    totalTrasladosImpuestoIVA16?: number;
    totalTrasladosBaseIVA8?: number;
    totalTrasladosImpuestoIVA8?: number;
    totalTrasladosBaseIVA0?: number;
    totalTrasladosImpuestoIVA0?: number;
    totalTrasladosBaseIVAExento?: number;
    montoTotalPagos?: number;

    constructor(data?: Partial<Totales>) {
        if (data) Object.assign(this, data);
    }
}
