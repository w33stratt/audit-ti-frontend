import { AuditFindingListFeature } from "./features/audit-finding-list.feature";
import { AuditPlanListFeature } from "./features/audit-plan-list.feature";
import { AuditProgramListFeature } from "./features/audit-program-list.feature";
import { AuditSummaryListFeature } from "./features/audit-summary-list.feature";
import { TemporaryFindingListFeature } from "./features/temporary-finding-list.feature";
import { UserListFeature } from "./features/user-list.feature";

export const AppState = { 
    user: UserListFeature.reducer,
    plan: AuditPlanListFeature.reducer,
    summary: AuditSummaryListFeature.reducer,
    program: AuditProgramListFeature.reducer,
    temporary: TemporaryFindingListFeature.reducer,
    finding: AuditFindingListFeature.reducer,
}