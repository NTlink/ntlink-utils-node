
export class NtlinkUtilException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'NtlinkUtilException';
    }
}
