import { createFeature, createReducer, on } from '@ngrx/store';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { AuditFindingDashboardDTO } from 'src/app/pages/audit-finding/dtos/audit-finding-dashboard.dto';
import { AuditFindingDTO } from 'src/app/pages/audit-finding/dtos/audit-finding.dto';
import { onClearSelectedAuditFinding, onLoadAuditFindingList, onLoadMediaList, onLoadProgressList, onLoadTemporaryList } from '../actions/audit-finding-list.action';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { AuditFindingTemporaryDTO } from 'src/app/pages/audit-finding/dtos/audit-finding-temporary.dto';
import { AuditProgressDTO } from 'src/app/pages/audit-finding/dtos/audit-progress.dto';
import { PaginationNonDashoardDTO } from 'src/app/core/dtos/pagination-non-dashboard.dto';

export interface AuditFindingListFeatureState {
  auditFindingListPaginated: PaginationDTO<AuditFindingDTO, AuditFindingDashboardDTO>;
  auditProgressListPaginated: PaginationNonDashoardDTO<AuditProgressDTO>;
  mediaList: ObjectResultDTO<DropdownDTO>;
  temporaryList: ObjectResultDTO<AuditFindingTemporaryDTO>;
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

export const initialStateAuditFinding: PaginationDTO<AuditFindingDTO, AuditFindingDashboardDTO> = {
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

export const initialStateAuditProgress: PaginationNonDashoardDTO<AuditProgressDTO> = {
  data: {
    item: []
  },
  meta: {
    currentPage: 0,
    totalPage: 0,
    totalItems: 0,
    totalItemsPerPage: 0
  },
  time: null
}

export const initialState: AuditFindingListFeatureState = {
  auditFindingListPaginated: initialStateAuditFinding,
  mediaList: initialDropdown,
  temporaryList: initialDropdown,
  auditProgressListPaginated: {
    data: {
      item: []
    },
    meta: {
      currentPage: 0,
      totalPage: 0,
      totalItems: 0,
      totalItemsPerPage: 0
    },
    time: null
  }
};

export const AuditFindingListFeature = createFeature({
  name: 'AuditFindingListFeature',
  reducer: createReducer(
    initialState,
    on(onLoadAuditFindingList, (
        state: AuditFindingListFeatureState,
        data: PaginationDTO<AuditFindingDTO, AuditFindingDashboardDTO>
      ) => ({
        ...state,
        auditFindingListPaginated: data,
      })
    ),
    on(onLoadMediaList, (
        state: AuditFindingListFeatureState,
        data: ObjectResultDTO<DropdownDTO>
      ) => ({
        ...state,
        mediaList: data,
      })
    ),
    on(onLoadTemporaryList, (
        state: AuditFindingListFeatureState,
        data: ObjectResultDTO<AuditFindingTemporaryDTO>
      ) => ({
        ...state,
        temporaryList: data,
      })
    ),
    on(onLoadProgressList, (
        state: AuditFindingListFeatureState,
        data: PaginationNonDashoardDTO<AuditProgressDTO>
      ) => ({
        ...state,
        auditProgressListPaginated: data,
      })
    ),
    on(onClearSelectedAuditFinding, (
        state: AuditFindingListFeatureState
      ) => ({
        ...state
      })
    )
  ),
});
