type ApiError = { message?: string };

export class ApiRequestError extends Error {
    readonly status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = 'ApiRequestError';
        this.status = status;
    }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(path, {
        ...init,
        credentials: 'include',
        headers: {
            ...(init.body ? { 'Content-Type': 'application/json' } : {}),
            ...init.headers,
        },
    });

    if (response.status === 204) {
        return undefined as T;
    }

    const result = await response.json() as T & ApiError;
    if (!response.ok) {
        throw new ApiRequestError(result.message || `Request failed (${response.status})`, response.status);
    }
    return result;
}
