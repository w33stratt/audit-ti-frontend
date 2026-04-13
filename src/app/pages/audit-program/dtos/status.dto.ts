import { AuditProgramStatusEnum } from "../enums/audit-program-status.enum";

export interface StatusDTO {
    key: keyof typeof AuditProgramStatusEnum;
    value: AuditProgramStatusEnum;
}