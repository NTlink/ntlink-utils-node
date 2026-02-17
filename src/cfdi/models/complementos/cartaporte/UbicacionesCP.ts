import { UbicacionCP } from './UbicacionCP';

export class UbicacionesCP {
    ubicacion?: UbicacionCP[];

    constructor(data?: Partial<UbicacionesCP>) {
        if (data) {
            Object.assign(this, data);
            if (data.ubicacion) this.ubicacion = data.ubicacion.map(u => new UbicacionCP(u));
        }
    }
}
