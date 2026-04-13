import { AuditProgramExamineEnum } from "../enums/audit-program-examine.enum";

export interface ExamineDTO {
    key: keyof typeof AuditProgramExamineEnum;
    value: AuditProgramExamineEnum;
}