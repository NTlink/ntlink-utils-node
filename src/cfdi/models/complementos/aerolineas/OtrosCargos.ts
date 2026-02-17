import { Cargo } from './Cargo';

export class OtrosCargos {
    totalCargos!: number;
    cargo: Cargo[] = [];

    constructor(data?: Partial<OtrosCargos>) {
        if (data) {
            Object.assign(this, data);
            if (data.cargo) this.cargo = data.cargo.map(c => new Cargo(c));
        }
    }
}
