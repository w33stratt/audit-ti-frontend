import { AuditPlanCategoryEnum } from "../enums/audit-plan-category.enum";
import { AuditPlanPeriodEnum } from "../enums/audit-plan-period.enum";
import { AuditPlanStatusEnum } from "../enums/audit-plan-status.enum";

export interface AuditPlanRequestBody {
    auditNum: string;
    subject: string;
    objective: string;
    year: number;
    createdBy: string;
    period: keyof typeof AuditPlanPeriodEnum;
    category: keyof typeof AuditPlanCategoryEnum;
    status: keyof typeof AuditPlanStatusEnum;
}