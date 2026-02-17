import { Inmueble } from './Inmueble';

export class ParcialesConstruccion {
    inmueble!: Inmueble;
    version!: string;
    numPerLicoAut!: string;

    constructor(data?: Partial<ParcialesConstruccion>) {
        if (data) {
            Object.assign(this, data);
            if (data.inmueble) this.inmueble = new Inmueble(data.inmueble);
        }
    }
}
