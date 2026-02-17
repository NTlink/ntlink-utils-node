import { TrasladoP } from './TrasladoP';

export class TrasladosP {
    trasladoP!: TrasladoP[];

    constructor(data?: Partial<TrasladosP>) {
        if (data) {
            Object.assign(this, data);
            if (data.trasladoP) this.trasladoP = data.trasladoP.map(item => new TrasladoP(item));
        }
    }
}
