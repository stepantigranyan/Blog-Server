class ApiError extends Error {
    readonly status: number;
    readonly error: string | string[];
    readonly success: boolean;

    constructor(status: number, error: string | string[]) {
        super();
        this.status = status;
        this.error = error;
        this.success = false;
    }

    static BadRequest(error: string | string[]) {
        return new ApiError(400, error);
    }

    static Unauthorized(error: string | string[]) {
        return new ApiError(401, error);
    }

    static Forbidden(error: string | string[]) {
        return new ApiError(403, error);
    }

    static NotFound(error: string | string[]) {
        return new ApiError(404, error);
    }

    static MethodNotAllowed(error: string | string[]) {
        return new ApiError(405, error);
    }
    static Conflict(error: string | string[]) {
        return new ApiError(409, error);
    }
}

export default ApiError;
