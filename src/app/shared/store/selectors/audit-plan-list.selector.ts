import { createFeatureSelector } from '@ngrx/store';
import { AuditPlanListFeature, AuditPlanListFeatureState } from '../features/audit-plan-list.feature';

export const AuditPlanListState = createFeatureSelector<AuditPlanListFeatureState>(AuditPlanListFeature.name);
