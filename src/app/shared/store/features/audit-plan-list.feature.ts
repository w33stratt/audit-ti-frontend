import { createFeature, createReducer, on } from '@ngrx/store';
import { 
  onClearSelectedAuditPlan, 
  onLoadAuditPlanList, 
  onRemoveSelectedAuditPlan, 
  onSelectedAuditPlan 
} from '../actions/audit-plan-list.action';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { AuditPlanDTO } from '../../../pages/audit-plan/dtos/audit-plan.dto';
import { AuditPlanDashboardDTO } from '../../../pages/audit-plan/dtos/audit-plan-dashboard.dto';

export interface AuditPlanListFeatureState {
  auditPlanListPaginated: PaginationDTO<AuditPlanDTO, AuditPlanDashboardDTO>;
  selectedAuditPlan: AuditPlanDTO;
}

export const initialStateAuditPlan: PaginationDTO<AuditPlanDTO, AuditPlanDashboardDTO> = {
  data: {
    item: [],
    dashboard: {
      planPending: 0,
      planRelease: 0,
      requestPending: 0,
      requestRelease: 0,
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

const initialState: AuditPlanListFeatureState = {
  auditPlanListPaginated: initialStateAuditPlan,
  selectedAuditPlan: <AuditPlanDTO>{}
};

export const AuditPlanListFeature = createFeature({
  name: 'AuditPlanListFeature',
  reducer: createReducer(
    initialState,
    on(onLoadAuditPlanList, (
        state: AuditPlanListFeatureState,
        data: PaginationDTO<AuditPlanDTO, AuditPlanDashboardDTO>
      ) => ({
        ...state,
        auditPlanListPaginated: data,
      })
    ),
    on(onSelectedAuditPlan, (
        state: AuditPlanListFeatureState,
        data: AuditPlanDTO
      ) => ({
        ...state,
        selectedAuditPlan: data,
      })
    ),
    on(onRemoveSelectedAuditPlan, (
        state: AuditPlanListFeatureState
      ) => ({
        ...state,
        selectedAuditPlan: <AuditPlanDTO>{},
      })
    ),
    on(onClearSelectedAuditPlan, (
        state: AuditPlanListFeatureState
      ) => ({
        ...state
      })
    )
  ),
});
