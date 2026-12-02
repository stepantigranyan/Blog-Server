class ApiError<T> extends Error {
    readonly status: number;
    readonly message: string;
    readonly errors: T | undefined;
    readonly success: boolean;

    constructor(status: number, message: string, errors?: T) {
        super();
        this.status = status;
        this.message = message;
        this.errors = errors;
        this.success = false;
    }

    static BadRequest<T>(message: string, errors?: T) {
        return new ApiError<T>(400, message, errors);
    }

    static Unauthorized<T>(message: string, errors?: T) {
        return new ApiError<T>(401, message, errors);
    }

    static Forbidden<T>(message: string, errors?: T) {
        return new ApiError<T>(403, message, errors);
    }

    static NotFound<T>(message: string, errors?: T) {
        return new ApiError<T>(404, message, errors);
    }

    static MethodNotAllowed<T>(message: string, errors?: T) {
        return new ApiError<T>(405, message, errors);
    }
    static Conflict<T>(message: string, errors?: T) {
        return new ApiError<T>(409, message, errors);
    }
}

export default ApiError;
