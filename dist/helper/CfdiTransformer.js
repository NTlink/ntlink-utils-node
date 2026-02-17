"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CfdiTransformer = void 0;
const xml2js = require("xml2js");
const XMLParserException_1 = require("../error/XMLParserException");
class CfdiTransformer {
    constructor() { }
    static async cfdiModelToString(cfdi) {
        try {
            const builder = new xml2js.Builder();
            return builder.buildObject({ 'cfdi:Comprobante': cfdi });
        }
        catch (ex) {
            throw new XMLParserException_1.XMLParserException(ex.message);
        }
    }
    static async xmlToCfdiModel(xml) {
        try {
            const parser = new xml2js.Parser({ explicitArray: false, mergeAttrs: true });
            const result = await parser.parseStringPromise(xml);
            return result['cfdi:Comprobante'] || result.Comprobante;
        }
        catch (ex) {
            throw new XMLParserException_1.XMLParserException(ex.message);
        }
    }
    static async xmlToTFD(xml) {
        try {
            const parser = new xml2js.Parser({ explicitArray: false, mergeAttrs: true });
            const result = await parser.parseStringPromise(xml);
            return result['tfd:TimbreFiscalDigital'] || result.TimbreFiscalDigital;
        }
        catch (ex) {
            throw new XMLParserException_1.XMLParserException(ex.message);
        }
    }
}
exports.CfdiTransformer = CfdiTransformer;
//# sourceMappingURL=CfdiTransformer.js.map