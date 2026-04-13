export interface ReviewsDTO {
    id?: number;
    uniqueId: string;
    temporaryFindingsId: number;
    personalNum: string;
    review: string;
    createdAt?: Date;
    updatedAt?: Date;
    personalName?: string;
    personalEmail?: string;
    picture?: string;
}