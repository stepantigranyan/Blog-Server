class ApiError extends Error {
    readonly status: number;
    readonly message: string;
    readonly success: boolean;

    constructor(status: number, message: string) {
        super();
        this.status = status;
        this.message = message;
        this.success = false;
    }

    static BadRequest(error: string) {
        return new ApiError(400, error);
    }

    static Unauthorized(error: string) {
        return new ApiError(401, error);
    }

    static Forbidden(error: string) {
        return new ApiError(403, error);
    }

    static NotFound(error: string) {
        return new ApiError(404, error);
    }

    static MethodNotAllowed(error: string) {
        return new ApiError(405, error);
    }
    static Conflict(error: string) {
        return new ApiError(409, error);
    }
}

export default ApiError;
