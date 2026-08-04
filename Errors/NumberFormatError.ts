export class NumberFormatError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "NumberFormatError"
    }
}