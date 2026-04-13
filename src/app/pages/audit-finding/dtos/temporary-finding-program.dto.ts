import { PersonalDTO } from "../../audit-program/dtos/summary-number.dto";

export interface TemporaryFindingProgramDTO {
    id: number;
    uniqueId: string;
    title: string;
    summaries: {
        teams: Array<PersonalDTO>;
    };
}