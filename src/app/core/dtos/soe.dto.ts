export interface SoeDTO {
    personalNumber: string;
    personalName: string;
    personalTitle: string;
    personalEmail: string;
    personalUnit: string;
    personalImage: string;
    personalGroup: string | null;
    personalSubGroup: string | null;
    personalJob: string | null;
    personalSuperior: string | null;
    isGmfEmployee: boolean;
}