import { AuditPlanCategoryEnum } from "../../audit-plan/enums/audit-plan-category.enum";
import { TeamsDTO } from "./teams.dto";

export interface AuditSummaryDTO {
    id: number;
    uniqueId: string;
    noSuratTugas: string;
    subject: string;
    objective: string;
    planStart: Date;
    planEnd: Date;
    actualStart: Date;
    actualEnd: Date;
    fileSuratTugas: string;
    planId: number;
    categoriesId: number;
    statusesId: number;
    dinas: Array<string>;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    teams: Array<TeamsDTO>;
    categories: {
        name: string;
        color: string;
    };
    statuses: {
        name: string;
        color: string;
    };
    plans: {
        category: keyof typeof AuditPlanCategoryEnum;
        year: number;
    };
    leader?: TeamsDTO;
    supervisor?: TeamsDTO;
}