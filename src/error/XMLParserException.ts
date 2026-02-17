export class XMLParserException extends Error {
    constructor(message: string, public cause?: any) {
        super(message);
        this.name = 'XMLParserException';
    }
}
