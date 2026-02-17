"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CfdiUtils = void 0;
const NtlinkUtilException_1 = require("../../NtlinkUtilException");
const QRCode = require("qrcode");
class CfdiUtils {
    constructor() { }
    static generateVerificationUrl(uuid, rfcEmisor, rfcReceptor, total, cfd) {
        return this.format(CfdiUtils.EXPRESION_STRING, uuid, rfcEmisor, rfcReceptor, total, cfd);
    }
    static generateOriginalChain(tfd) {
        return this.format(CfdiUtils.ORIGINAL_CHAIN_TEMPLATE, tfd.uuid, tfd.fechaTimbrado, tfd.rfcProvCertif, tfd.selloCFD, tfd.noCertificadoSAT);
    }
    static async generateQrCodeImage(text, width = this.DEFAULT_QR_CODE_WIDTH, height = this.DEFAULT_QR_CODE_HEIGHT) {
        try {
            const dataUrl = await QRCode.toDataURL(text, { width: width, margin: 1 });
            const base64 = dataUrl.split(',')[1];
            return base64;
        }
        catch (e) {
            throw new NtlinkUtilException_1.NtlinkUtilException('Error generando el codigo QR');
        }
    }
    static format(str, ...args) {
        let i = 0;
        return str.replace(/%s/g, () => args[i++] || '');
    }
}
exports.CfdiUtils = CfdiUtils;
CfdiUtils.ORIGINAL_CHAIN_TEMPLATE = '||1.1|%s|%s|%s|%s|%s||';
CfdiUtils.DEFAULT_QR_CODE_WIDTH = 200;
CfdiUtils.DEFAULT_QR_CODE_HEIGHT = 200;
CfdiUtils.EXPRESION_STRING = 'https://verificacfdi.facturaelectronica.sat.gob.mx/default.aspx?id=%s&re=%s&rr=%s&tt=%s&fe=%s';
//# sourceMappingURL=CfdiUtils.js.map