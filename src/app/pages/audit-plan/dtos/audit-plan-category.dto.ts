import { AuditPlanCategoryEnum } from "../enums/audit-plan-category.enum";

export interface AuditPlanCategoryDTO {
    key: keyof typeof AuditPlanCategoryEnum;
    value: AuditPlanCategoryEnum;
}