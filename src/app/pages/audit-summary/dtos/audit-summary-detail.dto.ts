import { TeamsDetailDTO } from "./teams-detail.dto";

export interface AuditSummaryDetailDTO {
    id: number;
    uniqueId: string;
    noSuratTugas: string;
    subject: string;
    objective: string;
    planStart: Date;
    planEnd: Date;
    actualStart: Date;
    actualEnd: Date;
    dinas: Array<string>;
    fileSuratTugas: string;
    planId: number;
    categoriesId: number;
    statusesId: number;
    createdAt: Date;
    updatedAt: Date;
    teams: Array<TeamsDetailDTO>
}