export interface MetaDTO {
    currentPage: number;
    totalPage: number;
    totalItems: number;
    totalItemsPerPage: number;
}

export interface PaginationDTO<T, U> {
    data: {
        item: Array<T>;
        dashboard: U;
    };
    meta: MetaDTO;
    time: Date | null;
}