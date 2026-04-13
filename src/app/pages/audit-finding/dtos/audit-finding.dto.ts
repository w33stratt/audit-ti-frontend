import { NotesDTO } from "../../audit-program/dtos/notes.dto";
import { PersonalDTO } from "../../audit-program/dtos/summary-number.dto";
import { ProgressDTO } from "./progress.dto";
import { RecommendationDTO } from "./recommendation.dto";
import { TemporaryFindingAuditeeDTO } from "./temporary-finding-auditee.dto";

interface AuditeePersonDTO {
    personalNum: string;
    name: string;
    email: string;
    picture: string;
}

export interface AuditFindingDTO {
    id: number;
    uniqueId: string;
    temporaryFindingId: number;
    targetDate: Date;
    auditPersonId: number;
    status: 'OPEN' | 'CLOSED';
    approvalStatus: 'UNDER_REVIEW_SPV' | 'NEED_UPDATE_BY_LEAD' | 'REJECTED' | 'WAITING_OF_APPROVAL' | 'APPROVED';
    reasonsRejection: string;
    realizationValue: number;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    temporaryFindings: {
        title: string;
        programs: {
            summaries: {
                plans: {
                    subject: string;
                    year: number;
                };
                createdBy: string;
                teams: Array<PersonalDTO>;
            };
            title: string;
            notes: Array<NotesDTO>;
            number: number;
            examiner: Array<string>;
        };
        findingClass: {
            name: string;
            color: string;
        };
        subFindingClass: {
            name: string;
            color: string;
        };
        value: number;
        currency: 'USD' | 'IDR';
        auditees: TemporaryFindingAuditeeDTO;
    };
    recommendations: Array<RecommendationDTO>;
    auditeePerson: AuditeePersonDTO;
    openRecommendations: number;
    closeRecommendations: number;
    statusAuditFinding: string;
    progresses: Array<ProgressDTO>;
}