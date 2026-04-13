export interface TemporaryFindingDTO {
    id: number;
    uniqueId: string;
    programId: number;
    title: string;
    condition: string;
    impact: string;
    criteria: string;
    rootCause: string;
    value: number;
    proposeRecommendation: Array<string>;
    currency: 'USD' | 'IDR';
    auditeeId: number;
    approvalStatus: 'DRAFT' | 'UNDER_REVIEW_LEAD' | 'NEED_UPDATE_BY_MEMBER' | 'NEED_UPDATE_BY_LEAD' | 'REJECTED' | 'UNDER_REVIEW_SPV' | 'WAITING_OF_APPROVAL' | 'APPROVED';
    reasonsRejection: string;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    findingClassId: number;
    subFindingClassId: number;
    programs: {
      summaries: {
        plans: {
          year: number;
        };
        noSuratTugas: string;
        subject: string;
        createdBy: string;
      };
      number: number;
      title: string;
      createdBy: string;
    };
    findingClass: {
      name: string;
      color: string;
    };
    subFindingClass: {
      name: string;
      color: string;
    };
    auditees: {
      dinas: string;
    };
    status: 'RELEASE' | 'UNRELEASE';
    auditFindingsTotalUsed: number;
}