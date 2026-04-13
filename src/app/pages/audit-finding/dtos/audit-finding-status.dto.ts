import { AuditFindingStatusEnum } from "../enums/audit-finding-status.enum";

export interface AuditFindingStatusDTO {
    key: keyof typeof AuditFindingStatusEnum;
    value: AuditFindingStatusEnum;
}