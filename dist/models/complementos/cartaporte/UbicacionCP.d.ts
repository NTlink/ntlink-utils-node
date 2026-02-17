import { DomicilioCP } from './DomicilioCP';
export declare class UbicacionCP {
    domicilio?: DomicilioCP;
    tipoUbicacion?: string;
    idUbicacion?: string;
    rfcRemitenteDestinatario?: string;
    nombreRemitenteDestinatario?: string;
    numRegIdTrib?: string;
    residenciaFiscal?: string;
    numEstacion?: string;
    nombreEstacion?: string;
    navegacionTrafico?: string;
    fechaHoraSalidaLlegada?: string;
    tipoEstacion?: string;
    distanciaRecorrida?: number;
    constructor(data?: Partial<UbicacionCP>);
}
