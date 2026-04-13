import { PersonalDTO } from "../../audit-program/dtos/summary-number.dto";

interface AuditeesDTO {
    id: number;
    uniqueId: string;
    dinas: string;
    personalNameVp: string;
    personaNumberVp: number;
    personalPosition: string;
    pictureVp: string;
    emailVp: string;
}

export interface AuditFindingTemporaryDTO {
    id: number;
    uniqueId: string;
    programId: number;
    title: string;
    condition: string;
    impact: string;
    criteria: string;
    rootCause: string;
    value: number;
    proposeRecommendation: Array<string>;
    currency: 'USD' | 'IDR';
    approvalStatus: 'UNDER_REVIEW' | 'NEED_UPDATE_BY_MEMBER' | 'NEED_UPDATE_BY_LEAD' | 'REJECTED' | 'APPROVED_BY_LEAD' | 'WAITING_OF_APPROVAL' | 'APPROVED';
    reasonsRejection: string;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    findingClassId: number;
    subFindingClassId: number;
    programs: {
        number: number;
        title: string;
        summaries: {
            noSuratTugas: string;
            createdBy: string;
            teams: Array<PersonalDTO>;
            plans: {
                auditNum: string;
            };
        };
    };
    auditees: AuditeesDTO;
}