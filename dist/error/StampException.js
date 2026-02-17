"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StampException = void 0;
class StampException extends Error {
    constructor(message, cause) {
        super(message);
        this.cause = cause;
        this.name = 'StampException';
    }
}
exports.StampException = StampException;
//# sourceMappingURL=StampException.js.map