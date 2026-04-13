import { createFeature, createReducer, on } from '@ngrx/store';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { AuditSummaryDTO } from '../../../pages/audit-summary/dtos/audit-summary.dto';
import { AuditSummaryDashboardDTO } from '../../../pages/audit-summary/dtos/audit-summary-dashboard.dto';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { 
  onClearSelectedAuditSummary, 
  onLoadAuditSummaryList, 
  onLoadPositionList, 
  onRemoveSelectedAuditSummary, 
  onSelectedAuditSummary 
} from '../actions/audit-summary-list.action';
import { TemporaryFindingAuditeeDTO } from 'src/app/pages/audit-finding/dtos/temporary-finding-auditee.dto';

export interface AuditSummaryListFeatureState {
  auditSummaryListPaginated: PaginationDTO<AuditSummaryDTO, AuditSummaryDashboardDTO>;
  positionList: ObjectResultDTO<DropdownDTO>;
  selectedAuditSummary: AuditSummaryDTO;
}

const initialDropdown: ObjectResultDTO<DropdownDTO> = {
  data: {
    item: []
  },
  meta: {
    status: ''
  },
  time: null
}

export const initialStateAuditSummary: PaginationDTO<AuditSummaryDTO, AuditSummaryDashboardDTO> = {
  data: {
    item: [],
    dashboard: {
      calculationStatus: {
        onTrack: 0,
        overDue: 0,
        finish: 0
      },
      arrayStatuses: [],
      chart: []
    }
  },
  meta: {
    currentPage: 0,
    totalPage: 0,
    totalItems: 0,
    totalItemsPerPage: 0
  },
  time: null
}

const initialState: AuditSummaryListFeatureState = {
  auditSummaryListPaginated: initialStateAuditSummary,
  positionList: initialDropdown,
  selectedAuditSummary: <AuditSummaryDTO>{}
};

export const AuditSummaryListFeature = createFeature({
  name: 'AuditSummaryListFeature',
  reducer: createReducer(
    initialState,
    on(onLoadAuditSummaryList, (
        state: AuditSummaryListFeatureState,
        data: PaginationDTO<AuditSummaryDTO, AuditSummaryDashboardDTO>
      ) => ({
        ...state,
        auditSummaryListPaginated: data,
      })
    ),
    on(onLoadPositionList, (
        state: AuditSummaryListFeatureState,
        data: ObjectResultDTO<DropdownDTO>
      ) => ({
        ...state,
        positionList: data,
      })
    ),
    on(onSelectedAuditSummary, (
      state: AuditSummaryListFeatureState,
      data: AuditSummaryDTO
    ) => ({
      ...state,
      selectedAuditSummary: data,
    })
    ),
    on(onRemoveSelectedAuditSummary, (
        state: AuditSummaryListFeatureState
      ) => ({
        ...state,
        selectedAuditSummary: <AuditSummaryDTO>{},
      })
    ),
    on(onClearSelectedAuditSummary, (
        state: AuditSummaryListFeatureState
      ) => ({
        ...state
      })
    )
  ),
});
