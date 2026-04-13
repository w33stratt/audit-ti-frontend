import { createFeature, createReducer, on } from '@ngrx/store';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { TemporaryFindingDashboardDTO } from 'src/app/pages/audit-finding/dtos/temporary-finding-dashboard.dto';
import { TemporaryFindingDTO } from 'src/app/pages/audit-finding/dtos/temporary-finding.dto';
import { 
  onClearSelectedTemporaryFinding, 
  onLoadAuditeeList, 
  onLoadClassList, 
  onLoadProgramList, 
  onLoadSubClassList, 
  onLoadTemporaryFindingList, 
  onRemoveSelectedTemporaryFinding, 
  onSelectedTemporaryFinding 
} from '../actions/temporary-finding-list.action';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { TemporaryFindingProgramDTO } from 'src/app/pages/audit-finding/dtos/temporary-finding-program.dto';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { TemporaryFindingAuditeeDTO } from 'src/app/pages/audit-finding/dtos/temporary-finding-auditee.dto';

export interface TemporaryFindingListFeatureState {
  temporaryFindingListPaginated: PaginationDTO<TemporaryFindingDTO, TemporaryFindingDashboardDTO>;
  programList: ObjectResultDTO<TemporaryFindingProgramDTO>;
  classList: ObjectResultDTO<DropdownDTO>;
  subclassList: ObjectResultDTO<DropdownDTO>;
  auditeeList: ObjectResultDTO<TemporaryFindingAuditeeDTO>;
  selectedTemporaryFinding: TemporaryFindingDTO;
}

const initialDropdown = {
  data: {
    item: []
  },
  meta: {
    status: ''
  },
  time: null
}

export const initialStateTemporaryFinding: PaginationDTO<TemporaryFindingDTO, TemporaryFindingDashboardDTO> = {
  data: {
    item: [],
    dashboard: {
      countAuditFinding: 0,
      statusOpen: 0,
      statusClosed: 0,
      chart: [],
      calculationStatus: {
        onTrack: 0,
        overDue: 0,
        finish: 0
      },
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

export const initialState: TemporaryFindingListFeatureState = {
  temporaryFindingListPaginated: initialStateTemporaryFinding,
  selectedTemporaryFinding: <TemporaryFindingDTO>{},
  programList: initialDropdown,
  classList: initialDropdown,
  subclassList: initialDropdown,
  auditeeList: initialDropdown
};

export const TemporaryFindingListFeature = createFeature({
  name: 'TemporaryFindingListFeature',
  reducer: createReducer(
    initialState,
    on(onLoadTemporaryFindingList, (
        state: TemporaryFindingListFeatureState,
        data: PaginationDTO<TemporaryFindingDTO, TemporaryFindingDashboardDTO>
      ) => ({
        ...state,
        temporaryFindingListPaginated: data,
      })
    ),
    on(onLoadProgramList, (
        state: TemporaryFindingListFeatureState,
        data: ObjectResultDTO<TemporaryFindingProgramDTO>
      ) => ({
        ...state,
        programList: data,
      })
    ),
    on(onLoadClassList, (
        state: TemporaryFindingListFeatureState,
        data: ObjectResultDTO<DropdownDTO>
      ) => ({
        ...state,
        classList: data,
      })
    ),
    on(onLoadSubClassList, (
        state: TemporaryFindingListFeatureState,
        data: ObjectResultDTO<DropdownDTO>
      ) => ({
        ...state,
        subclassList: data,
      })
    ),
    on(onLoadAuditeeList, (
        state: TemporaryFindingListFeatureState,
        data: ObjectResultDTO<TemporaryFindingAuditeeDTO>
      ) => ({
        ...state,
        auditeeList: data,
      })
    ),
    on(onSelectedTemporaryFinding, (
        state: TemporaryFindingListFeatureState,
        data: TemporaryFindingDTO
      ) => ({
        ...state,
        selectedTemporaryFinding: data,
      })
    ),
    on(onRemoveSelectedTemporaryFinding, (
        state: TemporaryFindingListFeatureState
      ) => ({
        ...state,
        selectedTemporaryFinding: <TemporaryFindingDTO>{},
      })
    ),
    on(onClearSelectedTemporaryFinding, (
        state: TemporaryFindingListFeatureState
      ) => ({
        ...state
      })
    )
  ),
});
