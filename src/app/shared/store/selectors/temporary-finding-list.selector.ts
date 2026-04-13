import { createFeatureSelector } from '@ngrx/store';
import { TemporaryFindingListFeature, TemporaryFindingListFeatureState } from '../features/temporary-finding-list.feature';

export const TemporaryFindingListState = createFeatureSelector<TemporaryFindingListFeatureState>(TemporaryFindingListFeature.name);
