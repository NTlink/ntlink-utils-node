export class HorasExtra {
    dias!: number;
    tipoHoras!: string;
    horasExtra!: number;
    importePagado!: number;

    constructor(data?: Partial<HorasExtra>) {
        if (data) Object.assign(this, data);
    }
}
