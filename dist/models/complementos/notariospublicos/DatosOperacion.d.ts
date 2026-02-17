export declare class DatosOperacion {
    numInstrumentoNotarial: number;
    fechaInstNotarial?: string;
    montoOperacion?: number;
    subtotal?: number;
    iva?: number;
    constructor(data?: Partial<DatosOperacion>);
}
