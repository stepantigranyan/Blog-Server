class ApiSuccess {
    readonly status: number;
    readonly success: boolean;
    readonly message: string | string[];
    readonly data?: unknown | unknown[];

    constructor(status: number, message: string | string[], data?: unknown) {
        this.status = status;
        this.success = true;
        this.message = message;
        this.data = data;
    }

    static OK<TData>(message: string | string[], data: TData | TData[]) {
        return new ApiSuccess(200, message, data);
    }

    static Created<TData>(message: string | string[], data: TData | TData[]) {
        return new ApiSuccess(201, message, data);
    }

    static NoContent(message: string | string[]) {
        return new ApiSuccess(204, message);
    }
}

export default ApiSuccess;