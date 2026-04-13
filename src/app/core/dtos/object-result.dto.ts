export interface ObjectResultDTO<T> {
    data: {
        item: Array<T>;
    };
    meta: {
        status: string;
    };
    time: Date | null;
}