import { AuditPlanPeriodEnum } from "../enums/audit-plan-period.enum";

export interface AuditPlanPeriodDTO {
    key: keyof typeof AuditPlanPeriodEnum;
    value: AuditPlanPeriodEnum;
}