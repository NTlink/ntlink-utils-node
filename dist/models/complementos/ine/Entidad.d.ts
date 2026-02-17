import { TClaveEntidad } from './TClaveEntidad';
import { TAmbito } from './TAmbito';
import { Contabilidad } from './Contabilidad';
export declare class Entidad {
    claveEntidad: TClaveEntidad;
    ambito?: TAmbito;
    contabilidad: Contabilidad[];
    constructor(data?: Partial<Entidad>);
}
