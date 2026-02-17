import * as xml2js from 'xml2js';
import { XMLParserException } from '../error/XMLParserException';
import { Cfdi, TimbreFiscalDigital } from '../cfdi/models';

export class CfdiTransformer {
    private constructor() { }

    public static async cfdiModelToString(cfdi: Cfdi): Promise<string> {
        try {
            const builder = new xml2js.Builder();
            return builder.buildObject({ 'cfdi:Comprobante': cfdi });
        } catch (ex: any) {
            throw new XMLParserException(ex.message);
        }
    }

    public static async xmlToCfdiModel(xml: string): Promise<Cfdi> {
        try {
            const parser = new xml2js.Parser({ explicitArray: false, mergeAttrs: true });
            const result = await parser.parseStringPromise(xml);
            return result['cfdi:Comprobante'] || result.Comprobante;
        } catch (ex: any) {
            throw new XMLParserException(ex.message);
        }
    }

    public static async xmlToTFD(xml: string): Promise<TimbreFiscalDigital> {
        try {
            const parser = new xml2js.Parser({ explicitArray: false, mergeAttrs: true });
            const result = await parser.parseStringPromise(xml);
            return result['tfd:TimbreFiscalDigital'] || result.TimbreFiscalDigital;
        } catch (ex: any) {
            throw new XMLParserException(ex.message);
        }
    }
}
