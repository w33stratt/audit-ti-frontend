import { PersonalDTO, TeamsDropdownDTO } from "../../audit-program/dtos/summary-number.dto";
import { AuditProgramApprovalStatusEnum } from "../../audit-program/enums/audit-program-approval-status.enum";
import { AuditProgramConclusionEnum } from "../../audit-program/enums/audit-program-conclusion.enum";
import { AuditProgramExamineEnum } from "../../audit-program/enums/audit-program-examine.enum";
import { AuditProgramStatusEnum } from "../../audit-program/enums/audit-program-status.enum";
import { ReviewsDTO } from "./reviews.dto";

export interface TemporaryFindingDetailDTO {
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
    auditeeId: number;
    approvalStatus: 'DRAFT' | 'UNDER_REVIEW_LEAD' | 'NEED_UPDATE_BY_MEMBER' | 'NEED_UPDATE_BY_LEAD' | 'REJECTED' | 'UNDER_REVIEW_SPV' | 'WAITING_OF_APPROVAL' | 'APPROVED';
    reasonsRejection: string;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    findingClassId: number;
    subFindingClassId: number;
    programs: {
        id: number;
        uniqueId: string;
        summaryId: number;
        number: number;
        examineType: keyof typeof AuditProgramExamineEnum;
        title: string;
        description: string;
        examiner: Array<string>;
        testResult: string;
        conclusion: keyof typeof AuditProgramConclusionEnum;
        status: keyof typeof AuditProgramStatusEnum;
        plan: number;
        actual: number;
        approvalStatus: keyof typeof AuditProgramApprovalStatusEnum;
        reasonsRejection: string;
        createdBy: string;
        createdAt: Date;
        updatedAt: Date;
        summaries: {
            subject: string;
            noSuratTugas: string;
            teams: Array<PersonalDTO>;
        };
    };
    temporaryFindingReview: Array<ReviewsDTO>;
}