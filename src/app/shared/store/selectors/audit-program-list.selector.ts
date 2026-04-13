import { createFeatureSelector } from '@ngrx/store';
import { AuditProgramListFeature, AuditProgramListFeatureState } from '../features/audit-program-list.feature';

export const AuditProgramListState = createFeatureSelector<AuditProgramListFeatureState>(AuditProgramListFeature.name);
