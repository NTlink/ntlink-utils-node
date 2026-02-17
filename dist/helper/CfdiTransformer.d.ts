import { Cfdi, TimbreFiscalDigital } from '../cfdi/models';
export declare class CfdiTransformer {
    private constructor();
    static cfdiModelToString(cfdi: Cfdi): Promise<string>;
    static xmlToCfdiModel(xml: string): Promise<Cfdi>;
    static xmlToTFD(xml: string): Promise<TimbreFiscalDigital>;
}
