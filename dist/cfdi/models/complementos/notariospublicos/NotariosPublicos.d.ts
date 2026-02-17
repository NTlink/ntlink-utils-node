import { DescInmuebles } from './DescInmuebles';
import { DatosOperacion } from './DatosOperacion';
import { DatosNotario } from './DatosNotario';
import { DatosEnajenante } from './DatosEnajenante';
import { DatosAdquiriente } from './DatosAdquiriente';
export declare class NotariosPublicos {
    descInmuebles?: DescInmuebles;
    datosOperacion?: DatosOperacion;
    datosNotario?: DatosNotario;
    datosEnajenante?: DatosEnajenante;
    datosAdquiriente?: DatosAdquiriente;
    version?: string;
    constructor(data?: Partial<NotariosPublicos>);
}
