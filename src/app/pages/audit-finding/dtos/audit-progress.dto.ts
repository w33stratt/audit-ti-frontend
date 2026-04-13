import { AuditFindingProgressEnum } from "../enums/audit-finding-progress.enum";

export interface AuditProgressDTO {
    id: number;
    uniqueId: string;
    description: string;
    comment: string;
    name: string;
    position: string;
    status: keyof typeof AuditFindingProgressEnum;
    findingId: number;
    mediaTypeId: number;
    createdAt: Date;
    updatedAt: Date;
    recommendationsId: number;
    mediaType: {
        name: string;
    };
    findings: {
        temporaryFindings: {
          title: string;
          programs: {
            summaries: {
              subject: string;
            };
          };
        };
    };
    personalVp: {
        personalName: string;
        personalEmail: string;
        personalImage: string;
        dinas: string;
    };
    recommendation: string;
}