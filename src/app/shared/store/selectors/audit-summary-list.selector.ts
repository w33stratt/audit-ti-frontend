import { createFeatureSelector } from '@ngrx/store';
import { AuditSummaryListFeature, AuditSummaryListFeatureState } from '../features/audit-summary-list.feature';

export const AuditSummaryListState = createFeatureSelector<AuditSummaryListFeatureState>(AuditSummaryListFeature.name);
