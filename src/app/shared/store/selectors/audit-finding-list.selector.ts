import { createFeatureSelector } from '@ngrx/store';
import { AuditFindingListFeature, AuditFindingListFeatureState } from '../features/audit-finding-list.feature';

export const AuditFindingListState = createFeatureSelector<AuditFindingListFeatureState>(AuditFindingListFeature.name);
