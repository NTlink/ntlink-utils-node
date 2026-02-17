export class DatosOperacion {
    numInstrumentoNotarial!: number;
    fechaInstNotarial?: string;
    montoOperacion?: number;
    subtotal?: number;
    iva?: number;

    constructor(data?: Partial<DatosOperacion>) {
        if (data) Object.assign(this, data);
    }
}
