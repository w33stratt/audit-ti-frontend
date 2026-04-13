import { AuditFindingStatusEnum } from "../enums/audit-finding-status.enum";
import { ProgressRequestBodyDTO } from "./progress-request-body.dto";

export interface RecommendationRequestBodyDTO {
    id?: number | null;
    findingId: number;
    status: keyof typeof AuditFindingStatusEnum;
    description: string;
    followUpPlan: string;
    dueDate: Date;
    progresses: Array<ProgressRequestBodyDTO>;
}