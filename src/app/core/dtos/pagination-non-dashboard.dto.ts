import { MetaDTO } from "./pagination.dto";

export interface PaginationNonDashoardDTO<T> {
    data: {
        item: Array<T>;
    };
    meta: MetaDTO;
    time: Date | null;
}