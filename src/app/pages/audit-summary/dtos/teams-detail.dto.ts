export interface TeamsDetailDTO {
    id?: number;
    uniqueId?: string;
    summaryId: number;
    positionId: number;
    positions?: {
        id: number | null;
        uniqueId: string;
        name: string;
        createdAt: Date | null;
        updatedAt: Date | null;
    };
    personalNumber: string;
    createdAt?: Date;
    updatedAt?: Date;
    personalName: string;
    email: string;
    picture: string;
}