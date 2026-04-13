import { AuditProgramConclusionEnum } from "../enums/audit-program-conclusion.enum";
import { AuditProgramExamineEnum } from "../enums/audit-program-examine.enum";
import { AuditProgramStatusEnum } from "../enums/audit-program-status.enum";

export interface AuditProgramRequestBody {
    summaryId: number;
    number: number;
    examineType: keyof typeof AuditProgramExamineEnum;
    title: string;
    description: string;
    testResult: string;
    plan: number;
    actual?: number;
    examiner: Array<string>;
    conclusion: keyof typeof AuditProgramConclusionEnum;
    status: keyof typeof AuditProgramStatusEnum;
    role?: string;
}