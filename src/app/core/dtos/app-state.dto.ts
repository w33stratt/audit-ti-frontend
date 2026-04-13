import { AuditFindingListFeatureState } from "src/app/shared/store/features/audit-finding-list.feature";
import { AuditPlanListFeatureState } from "src/app/shared/store/features/audit-plan-list.feature";
import { AuditProgramListFeatureState } from "src/app/shared/store/features/audit-program-list.feature";
import { AuditSummaryListFeatureState } from "src/app/shared/store/features/audit-summary-list.feature";
import { TemporaryFindingListFeatureState } from "src/app/shared/store/features/temporary-finding-list.feature";
import { UserListFeatureState } from "src/app/shared/store/features/user-list.feature";

export interface AppStateDTO { 
    user: UserListFeatureState;
    plan: AuditPlanListFeatureState;
    summary: AuditSummaryListFeatureState;
    program: AuditProgramListFeatureState;
    temporary: TemporaryFindingListFeatureState;
    finding: AuditFindingListFeatureState;
}