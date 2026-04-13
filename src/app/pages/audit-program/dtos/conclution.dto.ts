import { AuditProgramConclusionEnum } from "../enums/audit-program-conclusion.enum";

export interface ConclusionDTO {
    key: keyof typeof AuditProgramConclusionEnum;
    value: AuditProgramConclusionEnum;
}