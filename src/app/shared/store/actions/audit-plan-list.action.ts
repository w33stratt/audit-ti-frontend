import { AuditPlanListActionType } from "../action-types/audit-plan-list.action.type";
import { createAction, props } from "@ngrx/store";
import { PaginationDTO } from "src/app/core/dtos/pagination.dto";
import { AuditPlanDTO } from "../../../pages/audit-plan/dtos/audit-plan.dto";
import { AuditPlanDashboardDTO } from "../../../pages/audit-plan/dtos/audit-plan-dashboard.dto";

export const onLoadAuditPlanList = createAction(
  AuditPlanListActionType.ON_LOAD_AUDIT_PLAN_LIST,
  props<PaginationDTO<AuditPlanDTO, AuditPlanDashboardDTO>>()
);

export const onSelectedAuditPlan = createAction(
  AuditPlanListActionType.ON_SELECTED_AUDIT_PLAN,
  props<AuditPlanDTO>()
);

export const onRemoveSelectedAuditPlan = createAction(
  AuditPlanListActionType.ON_REMOVE_SELECTED_AUDIT_PLAN
);

export const onClearSelectedAuditPlan = createAction(
  AuditPlanListActionType.CLEAR_SELECTED_AUDIT_PLAN
);
