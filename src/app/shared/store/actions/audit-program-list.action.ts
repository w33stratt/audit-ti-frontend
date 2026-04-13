import { createAction, props } from "@ngrx/store";
import { PaginationDTO } from "src/app/core/dtos/pagination.dto";
import { AuditProgramListActionType } from "../action-types/audit-program-list.action.type";
import { AuditProgramDTO } from "../../../pages/audit-program/dtos/audit-program.dto";
import { AuditProgramDashboardDTO } from "../../../pages/audit-program/dtos/audit-program-dashboard.dto";

export const onLoadAuditProgramList = createAction(
  AuditProgramListActionType.ON_LOAD_AUDIT_PROGRAM_LIST,
  props<PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>>()
);

export const onLoadNeedReviewList = createAction(
  AuditProgramListActionType.ON_LOAD_NEED_REVIEW_LIST,
  props<PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>>()
);

export const onLoadNeedApprovalList = createAction(
  AuditProgramListActionType.ON_LOAD_NEED_APPROVAL_LIST,
  props<PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>>()
);

export const onLoadAuditTestingList = createAction(
  AuditProgramListActionType.ON_LOAD_AUDIT_TESTING_LIST,
  props<PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>>()
);

export const onSelectedAuditProgram = createAction(
  AuditProgramListActionType.ON_SELECTED_AUDIT_PROGRAM,
  props<AuditProgramDTO>()
);

export const onRemoveSelectedAuditProgram = createAction(
  AuditProgramListActionType.ON_REMOVE_SELECTED_AUDIT_PROGRAM
);

export const onClearSelectedAuditProgram = createAction(
  AuditProgramListActionType.CLEAR_SELECTED_AUDIT_PROGRAM
);
