import { AuditFindingStatusEnum } from "../enums/audit-finding-status.enum";
import { RecommendationRequestBodyDTO } from "./recommendation-request-body.dto";

export interface AuditFindingRequestBodyDTO {
    temporaryFindingId: number;
    targetDate: Date;
    status: keyof typeof AuditFindingStatusEnum;
    realizationValue: number;
    recommendations: Array<RecommendationRequestBodyDTO>;
    createdBy?: string;
    condition: string;
    impact: string;
    rootCause: string;
    currency: 'USD' | 'IDR';
    value: number;
}
