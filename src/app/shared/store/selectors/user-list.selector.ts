import { createFeatureSelector } from '@ngrx/store';
import { UserListFeature, UserListFeatureState } from '../features/user-list.feature';

export const UserListState = createFeatureSelector<UserListFeatureState>(UserListFeature.name);
