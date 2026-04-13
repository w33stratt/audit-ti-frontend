import { AuditFindingProgressEnum } from "../enums/audit-finding-progress.enum";

export interface ProgressRequestBodyDTO {
    id?: number | null;
    findingId: number;
    description: string;
    status: keyof typeof AuditFindingProgressEnum;
    mediaTypeId: number;
    createdBy: string;
}