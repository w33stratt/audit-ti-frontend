import { createFeature, createReducer, on } from '@ngrx/store';
import { onSetUserRole } from '../actions/user-list.action';

export interface UserListFeatureState {
    role: string;
}

const initialState: UserListFeatureState = {
  role: ''
};

export const UserListFeature = createFeature({
  name: 'UserListFeature',
  reducer: createReducer(
    initialState,
    on(onSetUserRole, (
        state: UserListFeatureState,
        data: { role: string }
      ) => ({
        ...state,
        role: data.role,
      })
    )
  ),
});
