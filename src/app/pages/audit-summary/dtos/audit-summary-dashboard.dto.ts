interface DashboardItemDTO {
    icon: string;
    color: string;
    name: string;
    total: number;
}

export interface AuditSummaryDashboardDTO {
    calculationStatus: {
        onTrack: number;
        overDue: number;
        finish: number;
    };
    arrayStatuses: Array<DashboardItemDTO>;
    chart: Array<DashboardItemDTO>;
}