export enum AuditProgramListActionType {
  ON_LOAD_AUDIT_PROGRAM_LIST = '[Action:ON_LOAD_AUDIT_PROGRAM_LIST] => Load Table for Audit Program List',
  ON_LOAD_NEED_REVIEW_LIST = '[Action:ON_LOAD_NEED_REVIEW_LIST] => Load Table for Need Review List',
  ON_LOAD_NEED_APPROVAL_LIST = '[Action:ON_LOAD_NEED_APPROVAL_LIST] => Load Table for Need Approval List',
  ON_LOAD_AUDIT_TESTING_LIST = '[Action:ON_LOAD_AUDIT_TESTING_LIST] => Load Table for Audit Testing List',
  ON_SELECTED_AUDIT_PROGRAM = '[Action:ON_SELECTED_AUDIT_PROGRAM] => Set Selected Audit Program List',
  ON_REMOVE_SELECTED_AUDIT_PROGRAM = '[Action:ON_REMOVE_SELECTED_AUDIT_PROGRAM] => Remove Selected Audit Program List',
  CLEAR_SELECTED_AUDIT_PROGRAM = '[Action:CLEAR_SELECTED_AUDIT_PROGRAM] => Clear Selected Audit Program List',
}
