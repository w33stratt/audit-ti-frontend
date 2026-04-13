import { createAction, props } from "@ngrx/store";
import { AuditFindingListActionType } from "../action-types/audit-finding-list.action.type";
import { PaginationDTO } from "src/app/core/dtos/pagination.dto";
import { AuditFindingDTO } from "src/app/pages/audit-finding/dtos/audit-finding.dto";
import { AuditFindingDashboardDTO } from "src/app/pages/audit-finding/dtos/audit-finding-dashboard.dto";
import { ObjectResultDTO } from "src/app/core/dtos/object-result.dto";
import { DropdownDTO } from "src/app/core/dtos/dropdown.dto";
import { AuditFindingTemporaryDTO } from "src/app/pages/audit-finding/dtos/audit-finding-temporary.dto";
import { PaginationNonDashoardDTO } from "src/app/core/dtos/pagination-non-dashboard.dto";
import { AuditProgressDTO } from "src/app/pages/audit-finding/dtos/audit-progress.dto";

export const onLoadAuditFindingList = createAction(
  AuditFindingListActionType.ON_LOAD_AUDIT_FINDING_LIST,
  props<PaginationDTO<AuditFindingDTO, AuditFindingDashboardDTO>>()
);

export const onClearSelectedAuditFinding = createAction(
  AuditFindingListActionType.CLEAR_SELECTED_AUDIT_FINDING
);

export const onLoadMediaList = createAction(
  AuditFindingListActionType.ON_LOAD_MEDIA_LIST,
  props<ObjectResultDTO<DropdownDTO>>()
);

export const onLoadTemporaryList = createAction(
  AuditFindingListActionType.ON_LOAD_TEMPORARY_LIST,
  props<ObjectResultDTO<AuditFindingTemporaryDTO>>()
);

export const onLoadProgressList = createAction(
  AuditFindingListActionType.ON_LOAD_AUDIT_PROGRESS_LIST,
  props<PaginationNonDashoardDTO<AuditProgressDTO>>()
);
