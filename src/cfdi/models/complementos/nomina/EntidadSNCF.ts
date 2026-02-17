export class EntidadSNCF {
    origenRecurso!: string;
    montoRecursoPropio?: number;

    constructor(data?: Partial<EntidadSNCF>) {
        if (data) Object.assign(this, data);
    }
}
