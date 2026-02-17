import { DescInmuebles } from './DescInmuebles';
import { DatosOperacion } from './DatosOperacion';
import { DatosNotario } from './DatosNotario';
import { DatosEnajenante } from './DatosEnajenante';
import { DatosAdquiriente } from './DatosAdquiriente';

export class NotariosPublicos {
    descInmuebles?: DescInmuebles;
    datosOperacion?: DatosOperacion;
    datosNotario?: DatosNotario;
    datosEnajenante?: DatosEnajenante;
    datosAdquiriente?: DatosAdquiriente;
    version?: string;

    constructor(data?: Partial<NotariosPublicos>) {
        if (data) {
            Object.assign(this, data);
            if (data.descInmuebles) this.descInmuebles = new DescInmuebles(data.descInmuebles);
            if (data.datosOperacion) this.datosOperacion = new DatosOperacion(data.datosOperacion);
            if (data.datosNotario) this.datosNotario = new DatosNotario(data.datosNotario);
            if (data.datosEnajenante) this.datosEnajenante = new DatosEnajenante(data.datosEnajenante);
            if (data.datosAdquiriente) this.datosAdquiriente = new DatosAdquiriente(data.datosAdquiriente);
        }
    }
}
