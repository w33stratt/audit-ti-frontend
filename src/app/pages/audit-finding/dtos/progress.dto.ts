import { DropdownDTO } from "src/app/core/dtos/dropdown.dto";
import { AuditFindingProgressEnum } from "../enums/audit-finding-progress.enum";

export interface ProgressDTO {
    id: number;
    uniqueId?: string;
    findingId: number;
    description: string;
    name?: string;
    position?: string;
    status: keyof typeof AuditFindingProgressEnum;
    recommendation?: string;
    comment?: string;
    mediaType: DropdownDTO;
    createdBy?: string;
    createdAt?: Date;
    updatedAt?: Date;
}