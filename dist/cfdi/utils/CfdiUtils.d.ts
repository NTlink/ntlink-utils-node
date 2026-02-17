import { TimbreFiscalDigital } from '../models/complementos/timbrefiscaldigital/TimbreFiscalDigital';
export declare class CfdiUtils {
    private static readonly ORIGINAL_CHAIN_TEMPLATE;
    private static readonly DEFAULT_QR_CODE_WIDTH;
    private static readonly DEFAULT_QR_CODE_HEIGHT;
    private static readonly EXPRESION_STRING;
    private constructor();
    static generateVerificationUrl(uuid: string, rfcEmisor: string, rfcReceptor: string, total: string, cfd: string): string;
    static generateOriginalChain(tfd: TimbreFiscalDigital): string;
    static generateQrCodeImage(text: string, width?: number, height?: number): Promise<string>;
    private static format;
}
