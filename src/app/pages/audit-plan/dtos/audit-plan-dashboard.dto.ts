import { ChartDTO } from "src/app/core/dtos/chart.dto";

export interface AuditPlanDashboardDTO {
    planPending: number;
    planRelease: number;
    requestPending: number;
    requestRelease: number;
    chart: Array<ChartDTO>;
}