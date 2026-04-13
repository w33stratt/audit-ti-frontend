import { PathNotification } from "../services/notification.service";

export interface NotificationDTO {
    id: number;
    uniqueId: string;
    channel: string;
    content: {
        requestProjectId: string;
        message: string;
        fromNumber: string;
        fromName: string;
        fromUnit: string;
        toNumber: string;
        toName: PathNotification;
        toUnit: string;
        isViewed: boolean;
        createdBy: string;
        createdAt: Date;
        updatedBy: string;
        updatedAt: Date
    };
    createdAt: Date;
    updatedAt: Date;
}