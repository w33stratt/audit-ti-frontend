import { createAction, props } from "@ngrx/store";
import { UserListActionType } from "../action-types/user.action.type";

export const onSetUserRole = createAction(
  UserListActionType.SET_ROLE,
  props<{ role: string }>()
);
