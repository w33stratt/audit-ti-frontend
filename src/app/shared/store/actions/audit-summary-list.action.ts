import { AuditSummaryListActionType } from "../action-types/audit-summary-list.action.type";
import { createAction, props } from "@ngrx/store";
import { PaginationDTO } from "src/app/core/dtos/pagination.dto";
import { AuditSummaryDTO } from "../../../pages/audit-summary/dtos/audit-summary.dto";
import { AuditSummaryDashboardDTO } from "../../../pages/audit-summary/dtos/audit-summary-dashboard.dto";
import { DropdownDTO } from "src/app/core/dtos/dropdown.dto";
import { ObjectResultDTO } from "src/app/core/dtos/object-result.dto";
import { TemporaryFindingAuditeeDTO } from "src/app/pages/audit-finding/dtos/temporary-finding-auditee.dto";

export const onLoadAuditSummaryList = createAction(
  AuditSummaryListActionType.ON_LOAD_AUDIT_SUMMARY_LIST,
  props<PaginationDTO<AuditSummaryDTO, AuditSummaryDashboardDTO>>()
);

export const onSelectedAuditSummary = createAction(
  AuditSummaryListActionType.ON_SELECTED_AUDIT_SUMMARY,
  props<AuditSummaryDTO>()
);

export const onRemoveSelectedAuditSummary = createAction(
  AuditSummaryListActionType.ON_REMOVE_SELECTED_AUDIT_SUMMARY
);

export const onClearSelectedAuditSummary = createAction(
  AuditSummaryListActionType.CLEAR_SELECTED_AUDIT_SUMMARY
);

export const onLoadPositionList = createAction(
  AuditSummaryListActionType.ON_LOAD_POSITION_LIST,
  props<ObjectResultDTO<DropdownDTO>>()
);
