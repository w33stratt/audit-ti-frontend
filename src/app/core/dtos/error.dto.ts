export interface ErrorDTO {
    message: string;

    error: string;
    statusCode: number;
    time: Date;

    path: string;
    method: string;
    requestId: string;
    status: number;
}