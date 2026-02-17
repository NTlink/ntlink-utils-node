export class DatosUnAdquiriente {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;

    constructor(data?: Partial<DatosUnAdquiriente>) {
        if (data) Object.assign(this, data);
    }
}

export class DatosAdquirienteCopSC {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;
    porcentaje?: number;

    constructor(data?: Partial<DatosAdquirienteCopSC>) {
        if (data) Object.assign(this, data);
    }
}

export class DatosAdquirientesCopSC {
    datosAdquirienteCopSC?: DatosAdquirienteCopSC[];

    constructor(data?: Partial<DatosAdquirientesCopSC>) {
        if (data) {
            Object.assign(this, data);
            if (data.datosAdquirienteCopSC) this.datosAdquirienteCopSC = data.datosAdquirienteCopSC.map(d => new DatosAdquirienteCopSC(d));
        }
    }
}

export class DatosAdquiriente {
    datosUnAdquiriente?: DatosUnAdquiriente;
    datosAdquirientesCopSC?: DatosAdquirientesCopSC;
    coproSocConyugalE?: string;

    constructor(data?: Partial<DatosAdquiriente>) {
        if (data) {
            Object.assign(this, data);
            if (data.datosUnAdquiriente) this.datosUnAdquiriente = new DatosUnAdquiriente(data.datosUnAdquiriente);
            if (data.datosAdquirientesCopSC) this.datosAdquirientesCopSC = new DatosAdquirientesCopSC(data.datosAdquirientesCopSC);
        }
    }
}
