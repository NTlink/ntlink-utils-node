import { NtlinkUtilException } from '../../NtlinkUtilException';
import * as QRCode from 'qrcode';
import { TimbreFiscalDigital } from '../models/complementos/timbrefiscaldigital/TimbreFiscalDigital';

export class CfdiUtils {
    private static readonly ORIGINAL_CHAIN_TEMPLATE = '||1.1|%s|%s|%s|%s|%s||';
    private static readonly DEFAULT_QR_CODE_WIDTH = 200;
    private static readonly DEFAULT_QR_CODE_HEIGHT = 200;
    // From Constants.java (inferred standard SAT format)
    private static readonly EXPRESION_STRING = 'https://verificacfdi.facturaelectronica.sat.gob.mx/default.aspx?id=%s&re=%s&rr=%s&tt=%s&fe=%s';

    private constructor() { }

    public static generateVerificationUrl(
        uuid: string,
        rfcEmisor: string,
        rfcReceptor: string,
        total: string,
        cfd: string
    ): string {
        // String.format logic
        return this.format(CfdiUtils.EXPRESION_STRING, uuid, rfcEmisor, rfcReceptor, total, cfd);
    }

    public static generateOriginalChain(tfd: TimbreFiscalDigital): string {
        return this.format(
            CfdiUtils.ORIGINAL_CHAIN_TEMPLATE,
            tfd.uuid,
            tfd.fechaTimbrado,
            tfd.rfcProvCertif,
            tfd.selloCFD,
            tfd.noCertificadoSAT
        );
    }

    /**
     * Generates a QR code image from the given text.
     *
     * @param text The text to encode in the QR code (e.g., a URL).
     * @param width Optional width
     * @param height Optional height (ignored by some libs, handled via options)
     * @return A Promise resolving to a Base64 string representing the QR code image in PNG format.
     */
    public static async generateQrCodeImage(text: string, width: number = this.DEFAULT_QR_CODE_WIDTH, height: number = this.DEFAULT_QR_CODE_HEIGHT): Promise<string> {
        // console.info(`Generating QR code for text: ${text}`);
        try {
            // QRCode.toDataURL returns "data:image/png;base64,..."
            // Java code returned just the Base64 content?
            // "Base64.getEncoder().encodeToString(data)" -> No prefix.
            // So we strip prefix.
            const dataUrl = await QRCode.toDataURL(text, { width: width, margin: 1 });
            const base64 = dataUrl.split(',')[1];
            return base64;
        } catch (e) {
            throw new NtlinkUtilException('Error generando el codigo QR');
        }
    }

    // Helper for String.format style replacement
    private static format(str: string, ...args: string[]): string {
        let i = 0;
        return str.replace(/%s/g, () => args[i++] || '');
    }
}
