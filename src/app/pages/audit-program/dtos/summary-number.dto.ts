export interface TeamsDropdownDTO {
    personalNumber: string;
    name: string;
}

export interface PersonalDTO {
    id: number;
    uniqueId: string;
    summaryId: number;
    positionId: number;
    personalNumber: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface SummaryNumberDTO {
    id: number;
    title: string;
    teams: Array<TeamsDropdownDTO>;
    cae: PersonalDTO;
    supervisor: PersonalDTO;
    leader: PersonalDTO;
}