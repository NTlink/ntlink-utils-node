import { DescInmueble } from './DescInmueble';

export class DescInmuebles {
    descInmueble: DescInmueble[] = [];

    constructor(data?: Partial<DescInmuebles>) {
        if (data) {
            Object.assign(this, data);
            if (data.descInmueble) this.descInmueble = data.descInmueble.map(d => new DescInmueble(d));
        }
    }
}
