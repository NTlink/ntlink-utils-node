import { TInformacionAduanera } from './TInformacionAduanera';

export class VehiculoUsado {
    version!: string;
    montoAdquisicion!: number;
    montoEnajenacion!: number;
    claveVehicular!: string;
    marca!: string;
    tipo!: string;
    modelo!: string;
    numeroMotor!: string;
    numeroSerie!: string;
    niv!: string;
    valor!: number;
    informacionAduanera?: TInformacionAduanera[];

    constructor(data?: Partial<VehiculoUsado>) {
        if (data) {
            Object.assign(this, data);
            if (data.informacionAduanera) this.informacionAduanera = data.informacionAduanera.map(i => new TInformacionAduanera(i));
        }
    }
}
