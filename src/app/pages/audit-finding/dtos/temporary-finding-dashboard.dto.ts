import { ChartDTO } from "src/app/core/dtos/chart.dto";

export interface TemporaryFindingDashboardDTO {
    countAuditFinding: number;
    statusOpen: number;
    statusClosed: number;
    chart: Array<ChartDTO>;
    calculationStatus: {
        onTrack: number;
        overDue: number;
        finish: number;
    };
}