import { TInformacionAduanera } from './TInformacionAduanera';
export declare class VehiculoUsado {
    version: string;
    montoAdquisicion: number;
    montoEnajenacion: number;
    claveVehicular: string;
    marca: string;
    tipo: string;
    modelo: string;
    numeroMotor: string;
    numeroSerie: string;
    niv: string;
    valor: number;
    informacionAduanera?: TInformacionAduanera[];
    constructor(data?: Partial<VehiculoUsado>);
}
