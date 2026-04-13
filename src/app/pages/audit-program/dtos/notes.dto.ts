export interface NotesDTO {
    id?: number;
    uniqueId: string;
    programId: number;
    personalNum: string;
    message: string;
    createdAt?: Date;
    updatedAt?: Date;
    personalName?: string;
    personalEmail?: string;
    picture?: string;
}