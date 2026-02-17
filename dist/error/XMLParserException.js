"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.XMLParserException = void 0;
class XMLParserException extends Error {
    constructor(message, cause) {
        super(message);
        this.cause = cause;
        this.name = 'XMLParserException';
    }
}
exports.XMLParserException = XMLParserException;
//# sourceMappingURL=XMLParserException.js.map