import { AuditFindingStatusEnum } from "../enums/audit-finding-status.enum";
import { ProgressDTO } from "./progress.dto";

export interface RecommendationDTO {
    id: number;
    uniqueId: string;
    description: string;
    followUpPlan: string;
    dueDate: Date;
    status: keyof typeof AuditFindingStatusEnum;
    findingId: number;
    createdAt: Date;
    updatedAt: Date;
    progresses: Array<ProgressDTO>;
}