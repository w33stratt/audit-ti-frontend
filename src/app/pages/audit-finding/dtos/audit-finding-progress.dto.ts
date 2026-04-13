import { AuditFindingProgressEnum } from "../enums/audit-finding-progress.enum";

export interface AuditFindingProgressDTO {
    key: keyof typeof AuditFindingProgressEnum;
    value: AuditFindingProgressEnum;
}