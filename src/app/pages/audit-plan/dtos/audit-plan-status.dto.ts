import { AuditPlanStatusEnum } from "../enums/audit-plan-status.enum";

export interface AuditPlanStatusDTO {
    key: keyof typeof AuditPlanStatusEnum;
    value: AuditPlanStatusEnum;
}