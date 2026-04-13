import { AuditPlanCategoryEnum } from "../enums/audit-plan-category.enum";
import { AuditPlanPeriodEnum } from "../enums/audit-plan-period.enum";
import { AuditPlanStatusEnum } from "../enums/audit-plan-status.enum";

export interface AuditPlanDTO {
    id: number;
    uniqueId: string;
    auditNum: string;
    subject: string;
    objective: string;
    year: number;
    period: keyof typeof AuditPlanPeriodEnum;
    category: keyof typeof AuditPlanCategoryEnum;
    status: keyof typeof AuditPlanStatusEnum;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
}