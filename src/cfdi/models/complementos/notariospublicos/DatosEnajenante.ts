export class DatosUnEnajenante {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;

    constructor(data?: Partial<DatosUnEnajenante>) {
        if (data) Object.assign(this, data);
    }
}

export class DatosEnajenanteCopSC {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;
    porcentaje?: number;

    constructor(data?: Partial<DatosEnajenanteCopSC>) {
        if (data) Object.assign(this, data);
    }
}

export class DatosEnajenantesCopSC {
    datosEnajenanteCopSC?: DatosEnajenanteCopSC[];

    constructor(data?: Partial<DatosEnajenantesCopSC>) {
        if (data) {
            Object.assign(this, data);
            if (data.datosEnajenanteCopSC) this.datosEnajenanteCopSC = data.datosEnajenanteCopSC.map(d => new DatosEnajenanteCopSC(d));
        }
    }
}

export class DatosEnajenante {
    datosUnEnajenante?: DatosUnEnajenante;
    datosEnajenantesCopSC?: DatosEnajenantesCopSC;
    coproSocConyugalE?: string;

    constructor(data?: Partial<DatosEnajenante>) {
        if (data) {
            Object.assign(this, data);
            if (data.datosUnEnajenante) this.datosUnEnajenante = new DatosUnEnajenante(data.datosUnEnajenante);
            if (data.datosEnajenantesCopSC) this.datosEnajenantesCopSC = new DatosEnajenantesCopSC(data.datosEnajenantesCopSC);
        }
    }
}
