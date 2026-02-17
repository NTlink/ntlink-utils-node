import { NtlinkUtilException } from '../NtlinkUtilException';
import Decimal from 'decimal.js';

export class NumberTranslatorUtil {
    private static cantidadConLetra(s: string): string {
        let result = '';
        const totalBigDecimal = new Decimal(s).toDecimalPlaces(2, Decimal.ROUND_HALF_DOWN);
        const parteEntera = totalBigDecimal.trunc().toNumber();

        // JS integers are safe up to 2^53 - 1 (9 quadrillion). 
        // Java code processes up to "Mil Millones" (Billions). Safe for JS number.

        const triUnidades = parteEntera % 1000;
        const triMiles = Math.floor(parteEntera / 1000) % 1000;
        const triMillones = Math.floor(parteEntera / 1000000) % 1000;
        const triMilMillones = Math.floor(parteEntera / 1000000000) % 1000;

        if (parteEntera === 0) {
            result += 'Cero ';
            return result;
        }

        if (triMilMillones > 0) result += this.triTexto(triMilMillones) + 'Mil ';
        if (triMillones > 0) result += this.triTexto(triMillones);

        if (triMilMillones === 0 && triMillones === 1) result += 'Millón ';
        else if (triMilMillones > 0 || triMillones > 0) result += 'Millones ';

        if (triMiles > 0) result += this.triTexto(triMiles) + 'Mil ';
        if (triUnidades > 0) result += this.triTexto(triUnidades);

        return result;
    }

    private static triTexto(n: number): string {
        let result = '';
        const centenas = Math.floor(n / 100);
        const decenas = Math.floor((n % 100) / 10);
        const unidades = n % 10;

        switch (centenas) {
            case 0:
                break;
            case 1:
                if (decenas === 0 && unidades === 0) {
                    result += 'Cien ';
                    return result;
                } else result += 'Ciento ';
                break;
            case 2:
                result += 'Doscientos ';
                break;
            case 3:
                result += 'Trescientos ';
                break;
            case 4:
                result += 'Cuatrocientos ';
                break;
            case 5:
                result += 'Quinientos ';
                break;
            case 6:
                result += 'Seiscientos ';
                break;
            case 7:
                result += 'Setecientos ';
                break;
            case 8:
                result += 'Ochocientos ';
                break;
            case 9:
                result += 'Novecientos ';
                break;
        }

        switch (decenas) {
            case 0:
                break;
            case 1:
                if (unidades === 0) {
                    result += 'Diez ';
                    return result;
                } else if (unidades === 1) {
                    result += 'Once ';
                    return result;
                } else if (unidades === 2) {
                    result += 'Doce ';
                    return result;
                } else if (unidades === 3) {
                    result += 'Trece ';
                    return result;
                } else if (unidades === 4) {
                    result += 'Catorce ';
                    return result;
                } else if (unidades === 5) {
                    result += 'Quince ';
                    return result;
                } else result += 'Dieci';
                break;
            case 2:
                if (unidades === 0) {
                    result += 'Veinte ';
                    return result;
                } else result += 'Veinti';
                break;
            case 3:
                result += 'Treinta ';
                break;
            case 4:
                result += 'Cuarenta ';
                break;
            case 5:
                result += 'Cincuenta ';
                break;
            case 6:
                result += 'Sesenta ';
                break;
            case 7:
                result += 'Setenta ';
                break;
            case 8:
                result += 'Ochenta ';
                break;
            case 9:
                result += 'Noventa ';
                break;
        }

        if (decenas > 2 && unidades > 0) result += 'y ';

        switch (unidades) {
            case 0:
                break;
            case 1:
                result += 'Un ';
                break;
            case 2:
                result += 'Dos ';
                break;
            case 3:
                result += 'Tres ';
                break;
            case 4:
                result += 'Cuatro ';
                break;
            case 5:
                result += 'Cinco ';
                break;
            case 6:
                result += 'Seis ';
                break;
            case 7:
                result += 'Siete ';
                break;
            case 8:
                result += 'Ocho ';
                break;
            case 9:
                result += 'Nueve ';
                break;
        }

        return result;
    }

    /**
     * Translate a number to String value name
     *
     * @param number value to transform to string (Decimal or number)
     * @param currency Only supports MXN and USD
     * @return String value of the number
     */
    public static getStringNumber(number_val: number | any, currency: string): string {
        let exchange: string;
        if (number_val == null) throw new NtlinkUtilException('Number is mandatory');
        if (!currency || currency.trim() === '')
            throw new NtlinkUtilException('currency is mandatory');

        if (currency === 'MXN') {
            exchange = 'Pesos ';
        } else if (currency === 'USD') {
            exchange = 'Dolares ';
        } else {
            exchange = 'Pesos';
        }

        const numberDecimal = new Decimal(number_val);
        // Assuming scale is 2 for cents usually, or we take remainder
        // Java: number.remainder(BigDecimal.ONE).movePointRight(number.scale()).abs().toBigInteger();
        // If number is 10.50, scale is 2? or 1? Java BigDec stores scale. JS doesn't.
        // Standard practice for currency is 2 decimal places.

        const standardDecimal = numberDecimal.toFixed(2);
        const parts = standardDecimal.split('.');
        const integerPartStr = parts[0];
        const decimalPartStr = parts[1] || '00';

        return this.cantidadConLetra(integerPartStr)
            .concat(exchange)
            .concat(this.cantidadConLetra(decimalPartStr)) // Wait, "50 cents" -> "Cincuenta". Correct.
            .concat(' Centavos');
    }
}
