import { TeamsRequestBodyDTO } from "./teams-request-body.dto";

export interface AuditSummaryRequestBodyDTO {
    planId: number;
    categoriesId: number;
    statusesId: number;
    planStart: Date;
    planEnd: Date;
    actualStart: Date;
    actualEnd: Date;
    objective: string;
    subject: string;
    noSuratTugas: string;
    fileSuratTugas: string;
    createdBy: string;
    teams: Array<TeamsRequestBodyDTO>;
}