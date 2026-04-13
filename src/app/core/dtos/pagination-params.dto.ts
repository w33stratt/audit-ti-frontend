export interface PaginationParamsDTO {
    keyword?: string;
    filterBy?: string;
    year?: number;
    page: number;
    take: number;
    role?: string;
    sorting: string;
    orderBy: string;
}