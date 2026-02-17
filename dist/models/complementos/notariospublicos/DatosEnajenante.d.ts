export declare class DatosUnEnajenante {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;
    constructor(data?: Partial<DatosUnEnajenante>);
}
export declare class DatosEnajenanteCopSC {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;
    porcentaje?: number;
    constructor(data?: Partial<DatosEnajenanteCopSC>);
}
export declare class DatosEnajenantesCopSC {
    datosEnajenanteCopSC?: DatosEnajenanteCopSC[];
    constructor(data?: Partial<DatosEnajenantesCopSC>);
}
export declare class DatosEnajenante {
    datosUnEnajenante?: DatosUnEnajenante;
    datosEnajenantesCopSC?: DatosEnajenantesCopSC;
    coproSocConyugalE?: string;
    constructor(data?: Partial<DatosEnajenante>);
}
