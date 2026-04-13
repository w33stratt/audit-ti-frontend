export interface NotificationRequestBodyDTO {
    requestProjectId: string;
    message: string;
    fromNumber: string;
    fromName: string;
    fromUnit: string;
    toNumber: string;
    toName: string;
    toUnit: string;
    isViewed: boolean;
    createdBy: string;
    createdAt: Date;
    updatedBy: string;
    updatedAt: Date;
}