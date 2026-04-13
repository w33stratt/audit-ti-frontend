export interface ObjectDetailDTO<T> {
    data: {
        item: T;
    };
    meta: {
        status: string;
    };
    time: Date;
}