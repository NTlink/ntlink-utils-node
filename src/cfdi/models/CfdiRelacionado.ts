export class CfdiRelacionado {
    uuid!: string;

    constructor(data?: Partial<CfdiRelacionado>) {
        if (data) Object.assign(this, data);
    }
}
