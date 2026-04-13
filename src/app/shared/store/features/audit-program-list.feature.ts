import { createFeature, createReducer, on } from '@ngrx/store';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { AuditProgramDTO } from '../../../pages/audit-program/dtos/audit-program.dto';
import { AuditProgramDashboardDTO } from '../../../pages/audit-program/dtos/audit-program-dashboard.dto';
import { 
  onClearSelectedAuditProgram, 
  onLoadAuditProgramList, 
  onLoadNeedApprovalList, 
  onLoadNeedReviewList, 
  onLoadAuditTestingList, 
  onRemoveSelectedAuditProgram, 
  onSelectedAuditProgram
} from '../actions/audit-program-list.action';

export interface AuditProgramListFeatureState {
  auditProgramListPaginated: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>;
  needReviewListPaginated: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>;
  needApprovalListPaginated: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>;
  auditTestingListPaginated: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>;
  selectedAuditProgram: AuditProgramDTO;
}

export const initialStateAuditProgram: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO> = {
  data: {
    item: [],
    dashboard: {
      statusOpen: 0,
      statusTested: 0,
      statusNeedUpdate: 0,
      statusAproved: 0,
      conclusionOpen: 0,
      conclusionStatisfactory: 0,
      conclusionUnstatisfactory: 0,
      statusNeedReview: 0,
      statusNeedUpdateByLead: 0,
      statusNeedUpdateBySupervisor: 0,
      statusRejected: 0,
      statusReviewed: 0,
      statusWaitingOfTesting: 0,
      statusWaitingOfApproval: 0,
      statusApproved: 0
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

const initialState: AuditProgramListFeatureState = {
  auditProgramListPaginated: initialStateAuditProgram,
  needReviewListPaginated: initialStateAuditProgram,
  needApprovalListPaginated: initialStateAuditProgram,
  auditTestingListPaginated: initialStateAuditProgram,
  selectedAuditProgram: <AuditProgramDTO>{}
};

export const AuditProgramListFeature = createFeature({
  name: 'AuditProgramListFeature',
  reducer: createReducer(
    initialState,
    on(onLoadAuditProgramList, (
        state: AuditProgramListFeatureState,
        data: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>
      ) => ({
        ...state,
        auditProgramListPaginated: data,
      })
    ),
    on(onLoadNeedReviewList, (
        state: AuditProgramListFeatureState,
        data: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>
      ) => ({
        ...state,
        needReviewListPaginated: data,
      })
    ),
    on(onLoadNeedApprovalList, (
        state: AuditProgramListFeatureState,
        data: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>
      ) => ({
        ...state,
        needApprovalListPaginated: data,
      })
    ),
    on(onLoadAuditTestingList, (
        state: AuditProgramListFeatureState,
        data: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>
      ) => ({
        ...state,
        auditTestingListPaginated: data,
      })
    ),
    on(onSelectedAuditProgram, (
      state: AuditProgramListFeatureState,
      data: AuditProgramDTO
    ) => ({
      ...state,
      selectedAuditProgram: data,
    })
    ),
    on(onRemoveSelectedAuditProgram, (
        state: AuditProgramListFeatureState
      ) => ({
        ...state,
        selectedAuditSummary: <AuditProgramDTO>{},
      })
    ),
    on(
      onClearSelectedAuditProgram,
      (state: AuditProgramListFeatureState) => ({
        ...state
      })
    )
  ),
});
