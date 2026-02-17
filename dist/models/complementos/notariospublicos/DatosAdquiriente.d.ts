export declare class DatosUnAdquiriente {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;
    constructor(data?: Partial<DatosUnAdquiriente>);
}
export declare class DatosAdquirienteCopSC {
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    rfc?: string;
    curp?: string;
    porcentaje?: number;
    constructor(data?: Partial<DatosAdquirienteCopSC>);
}
export declare class DatosAdquirientesCopSC {
    datosAdquirienteCopSC?: DatosAdquirienteCopSC[];
    constructor(data?: Partial<DatosAdquirientesCopSC>);
}
export declare class DatosAdquiriente {
    datosUnAdquiriente?: DatosUnAdquiriente;
    datosAdquirientesCopSC?: DatosAdquirientesCopSC;
    coproSocConyugalE?: string;
    constructor(data?: Partial<DatosAdquiriente>);
}
