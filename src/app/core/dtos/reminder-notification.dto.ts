export interface ReminderNotificationDTO {
    data: {
        item: string;
    };
    meta: {
        status: string;
    };
    time: Date;
}