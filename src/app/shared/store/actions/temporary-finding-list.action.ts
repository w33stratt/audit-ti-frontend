import { createAction, props } from "@ngrx/store";
import { TemporaryFindingListActionType } from "../action-types/temporary-finding-list.action.type";
import { PaginationDTO } from "src/app/core/dtos/pagination.dto";
import { TemporaryFindingDTO } from "src/app/pages/audit-finding/dtos/temporary-finding.dto";
import { TemporaryFindingDashboardDTO } from "src/app/pages/audit-finding/dtos/temporary-finding-dashboard.dto";
import { ObjectResultDTO } from "src/app/core/dtos/object-result.dto";
import { TemporaryFindingProgramDTO } from "src/app/pages/audit-finding/dtos/temporary-finding-program.dto";
import { DropdownDTO } from "src/app/core/dtos/dropdown.dto";
import { TemporaryFindingAuditeeDTO } from "src/app/pages/audit-finding/dtos/temporary-finding-auditee.dto";

export const onLoadTemporaryFindingList = createAction(
  TemporaryFindingListActionType.ON_LOAD_TEMPORARY_FINDING_LIST,
  props<PaginationDTO<TemporaryFindingDTO, TemporaryFindingDashboardDTO>>()
);

export const onLoadProgramList = createAction(
  TemporaryFindingListActionType.ON_LOAD_PROGRAM_LIST,
  props<ObjectResultDTO<TemporaryFindingProgramDTO>>()
);

export const onLoadClassList = createAction(
  TemporaryFindingListActionType.ON_LOAD_CLASS_LIST,
  props<ObjectResultDTO<DropdownDTO>>()
);

export const onLoadSubClassList = createAction(
  TemporaryFindingListActionType.ON_LOAD_SUB_CLASS_LIST,
  props<ObjectResultDTO<DropdownDTO>>()
);

export const onLoadAuditeeList = createAction(
  TemporaryFindingListActionType.ON_LOAD_AUDITEE_LIST,
  props<ObjectResultDTO<TemporaryFindingAuditeeDTO>>()
);

export const onSelectedTemporaryFinding = createAction(
  TemporaryFindingListActionType.ON_SELECTED_TEMPORARY_FINDING,
  props<TemporaryFindingDTO>()
);

export const onRemoveSelectedTemporaryFinding = createAction(
  TemporaryFindingListActionType.ON_REMOVE_SELECTED_TEMPORARY_FINDING
);

export const onClearSelectedTemporaryFinding = createAction(
  TemporaryFindingListActionType.CLEAR_SELECTED_TEMPORARY_FINDING
);
