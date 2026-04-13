import { AuditProgramConclusionEnum } from "../enums/audit-program-conclusion.enum"
import { AuditProgramExamineEnum } from "../enums/audit-program-examine.enum"
import { AuditProgramStatusEnum } from "../enums/audit-program-status.enum"
import { NotesDTO } from "./notes.dto";
import { AuditProgramApprovalStatusEnum } from "../enums/audit-program-approval-status.enum";
import { PersonalDTO, TeamsDropdownDTO } from "./summary-number.dto";

export interface ExaminersProfil {
  name: string;
  email: string;
  photo: string;
}

export interface AuditProgramDTO {
    id: number;
    uniqueId: string;
    summaryId: number;
    number: number;
    examineType: keyof typeof AuditProgramExamineEnum;
    title: string;
    description: string;
    examiner: Array<string>;
    testResult: string;
    conclusion: keyof typeof AuditProgramConclusionEnum;
    status: keyof typeof AuditProgramStatusEnum;
    plan: number;
    actual: number;
    approvalStatus: keyof typeof AuditProgramApprovalStatusEnum;
    reasonsRejection: string;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    summaries: {
      plans: {
        year: number;
      };
      noSuratTugas: string;
      subject: string;
      createdBy: string;
      teams: Array<PersonalDTO>;
    };
    notes: Array<NotesDTO>;
    examinersProfil: Array<ExaminersProfil>;
}